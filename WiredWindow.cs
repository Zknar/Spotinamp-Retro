using System;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Threading;
using System.Windows.Forms;
using System.Windows.Automation;

internal static class WiredWindow {
    [DllImport("user32.dll")] static extern bool EnumWindows(EnumCallback callback, IntPtr data);
    delegate bool EnumCallback(IntPtr hwnd, IntPtr data);
    [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr hwnd, out int pid);
    [DllImport("user32.dll")] static extern int GetWindowLong(IntPtr hwnd, int index);
    [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr hwnd);
    [DllImport("user32.dll")] static extern bool IsIconic(IntPtr hwnd);
    [DllImport("user32.dll")] static extern bool ShowWindowAsync(IntPtr hwnd, int command);

    [DllImport("user32.dll")] static extern IntPtr SetThreadDpiAwarenessContext(IntPtr context);
    [DllImport("user32.dll")] static extern uint GetDpiForWindow(IntPtr hwnd);
    [DllImport("user32.dll")] static extern bool IsZoomed(IntPtr hwnd);
    [DllImport("user32.dll")] static extern bool ShowWindow(IntPtr hwnd, int command);
    [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr hwnd, out Rect rect);
    [DllImport("user32.dll")] static extern bool GetClientRect(IntPtr hwnd, out Rect rect);
    [DllImport("user32.dll")] static extern bool SetWindowPos(IntPtr hwnd, IntPtr after, int x, int y, int width, int height, uint flags);
    struct Rect { public int Left, Top, Right, Bottom; }
    static IntPtr fitted;
    static Rect previousFrame;

    // Handle caption dragging before Chromium enters its minimum-size move loop.
    delegate IntPtr MouseCallback(int code, IntPtr message, IntPtr data);
    static readonly MouseCallback mouseCallback=CaptionMouse;
    [DllImport("user32.dll")] static extern IntPtr SetWindowsHookEx(int type, MouseCallback callback, IntPtr module, uint thread);
    [DllImport("kernel32.dll")] static extern IntPtr GetModuleHandle(string name);
    [DllImport("user32.dll")] static extern bool UnhookWindowsHookEx(IntPtr hook);
    [DllImport("user32.dll")] static extern IntPtr CallNextHookEx(IntPtr hook,int code,IntPtr message,IntPtr data);
    [DllImport("user32.dll")] static extern IntPtr WindowFromPoint(System.Drawing.Point point);
    [DllImport("user32.dll")] static extern IntPtr GetAncestor(IntPtr hwnd,uint flags);
    [DllImport("user32.dll")] static extern IntPtr SendMessageTimeout(IntPtr hwnd,uint message,IntPtr w,IntPtr l,uint flags,uint timeout,out IntPtr result);
    [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr hwnd);
    static IntPtr dragging;
    static int offsetX,offsetY;
    static System.Drawing.Point lastClick;
    static readonly Stopwatch clickTimer=new Stopwatch();

    static IntPtr CaptionMouse(int code,IntPtr message,IntPtr data) {
        int msg=message.ToInt32();
        if (code>=0 && dragging!=IntPtr.Zero) {
            if (msg==0x202) {
                dragging=IntPtr.Zero;
                return new IntPtr(1);
            }
            if (msg==0x200 && !IsZoomed(dragging)) {
                int x=Marshal.ReadInt32(data), y=Marshal.ReadInt32(data,4);
                SetWindowPos(dragging,IntPtr.Zero,x-offsetX,y-offsetY,0,0,0x4415);
                if (Math.Abs(x-lastClick.X)>3 || Math.Abs(y-lastClick.Y)>3) clickTimer.Reset();
                return CallNextHookEx(IntPtr.Zero,code,message,data);
            }
        }
        if (code>=0 && msg==0x201 && fitted!=IntPtr.Zero) {
            var point=new System.Drawing.Point(Marshal.ReadInt32(data),Marshal.ReadInt32(data,4));
            if (GetAncestor(WindowFromPoint(point),2)==fitted && !IsZoomed(fitted)) {
                IntPtr hit;
                Rect frame;
                var coords=new IntPtr((point.Y<<16)|(point.X&0xffff));
                if (SendMessageTimeout(fitted,0x84,IntPtr.Zero,coords,2,30,out hit)!=IntPtr.Zero &&
                    hit.ToInt32()==2 && GetWindowRect(fitted,out frame)) {
                    SetForegroundWindow(fitted);
                    if (clickTimer.IsRunning && clickTimer.ElapsedMilliseconds<SystemInformation.DoubleClickTime &&
                        Math.Abs(point.X-lastClick.X)<SystemInformation.DoubleClickSize.Width &&
                        Math.Abs(point.Y-lastClick.Y)<SystemInformation.DoubleClickSize.Height) {
                        clickTimer.Reset();
                        ShowWindowAsync(fitted,3);
                    } else {
                        clickTimer.Restart();
                        lastClick=point;
                        offsetX=point.X-frame.Left;
                        offsetY=point.Y-frame.Top;
                    }
                    dragging=fitted;
                    return new IntPtr(1);
                }
            }
        }
        return CallNextHookEx(IntPtr.Zero,code,message,data);
    }

    static void PreserveMoveSize(IntPtr hwnd) {
        Rect frame;
        if (IsIconic(hwnd) || IsZoomed(hwnd) || !GetWindowRect(hwnd,out frame)) return;
        int width=previousFrame.Right-previousFrame.Left;
        int height=previousFrame.Bottom-previousFrame.Top;
        bool moved=frame.Left!=previousFrame.Left || frame.Top!=previousFrame.Top;
        // Spotify widens a compact window to its minimum width on a caption drag.
        // A move preserves height. Leave deliberate two-axis resizing alone.
        if (moved && width>0 && frame.Right-frame.Left>width && frame.Bottom-frame.Top==height) {
            SetWindowPos(hwnd,IntPtr.Zero,0,0,width,height,0x416);
            GetWindowRect(hwnd,out frame);
        }
        previousFrame=frame;
    }

    static bool FitPlayer(IntPtr hwnd) {
        var area=Screen.FromHandle(hwnd).WorkingArea;
        if (IsZoomed(hwnd)) ShowWindow(hwnd,9);
        Rect frame, client;
        if (!GetWindowRect(hwnd,out frame) || !GetClientRect(hwnd,out client)) return false;
        int borderX=frame.Right-frame.Left-client.Right;
        int borderY=frame.Bottom-frame.Top-client.Bottom;
        double dpi=GetDpiForWindow(hwnd)/96.0;
        // The stage starts below the 32px title bar and reserves 12px vertically.
        double scale=Math.Min(1.15*dpi,Math.Min((area.Width-borderX)/550.0,
            (area.Height-borderY-44*dpi)/692.0));
        if (scale<=0) return false;
        int width=(int)Math.Round(550*scale)+borderX;
        int height=(int)Math.Round(692*scale+44*dpi)+borderY;
        return SetWindowPos(hwnd,IntPtr.Zero,area.Left+(area.Width-width)/2,
            area.Top+(area.Height-height)/2,width,height,0x414);
    }

    static readonly Condition WidgetDocument = new AndCondition(
        new PropertyCondition(AutomationElement.AutomationIdProperty, "RootWebArea"),
        new PropertyCondition(AutomationElement.NameProperty, "Spotinamp-Retro · by DNar"));
    static IntPtr handled;

    static bool Inspect(IntPtr hwnd, IntPtr unused) {
        int pid;
        GetWindowThreadProcessId(hwnd, out pid);
        if (!IsWindowVisible(hwnd)) return true;
        try {
            using (var app=Process.GetProcessById(pid)) {
                if (!app.ProcessName.Equals("Spotify",StringComparison.OrdinalIgnoreCase)) return true;
            }
            if ((GetWindowLong(hwnd,-20) & 8)==0) {
                if (hwnd==fitted) PreserveMoveSize(hwnd);
                else if ( !IsIconic(hwnd) && (GetWindowLong(hwnd,-16) & 0x20000)!=0 &&
                    FitPlayer(hwnd)) {
                    fitted=hwnd;
                    GetWindowRect(hwnd,out previousFrame);
                }
                return true;
            }
            if (hwnd==handled) return true;
            var root=AutomationElement.FromHandle(hwnd);
            if (root.FindFirst(TreeScope.Descendants,WidgetDocument)==null) return true;
            EnumWindows(delegate(IntPtr main, IntPtr ignored) {
                int owner;
                GetWindowThreadProcessId(main,out owner);
                // WS_MINIMIZEBOX belongs to the main player, not the PiP surface.
                if (owner==pid && main!=hwnd && IsWindowVisible(main) &&
                    (GetWindowLong(main,-16) & 0x20000)!=0 && !IsIconic(main))
                    ShowWindowAsync(main,6);
                return true;
            },IntPtr.Zero);
            handled=hwnd;
            return true;
        } catch (ElementNotAvailableException) { return true; }
          catch (ArgumentException) { return true; }
          catch (InvalidOperationException) { return true; }
          catch (COMException) { return true; }
    }

    [MTAThread]
    static void Main(string[] args) {
        if (args.Length==1 && args[0]!="--watch")
            Process.Start(new ProcessStartInfo(args[0],"auto"){UseShellExecute=false,CreateNoWindow=true});
        SetThreadDpiAwarenessContext(new IntPtr(-4));
        bool first;
        using (var gate=new Mutex(true,@"Local\SpotifyRetroWiredWindowWatcher",out first)) {
            if (!first) {
                if (args.Length==1 && args[0]!="--watch") EnumWindows(Inspect,IntPtr.Zero);
                return;
            }
            int idle=0;
            var hook=SetWindowsHookEx(14,mouseCallback,GetModuleHandle(null),0);
            using (var timer=new System.Windows.Forms.Timer()) {
                timer.Interval=500;
                timer.Tick+=delegate {
                EnumWindows(Inspect,IntPtr.Zero);
                if (handled!=IntPtr.Zero && !IsWindowVisible(handled)) handled=IntPtr.Zero;
                var players=Process.GetProcessesByName("Spotify");
                idle=players.Length==0 ? idle+1 : 0;
                foreach (var player in players) player.Dispose();
                if (idle>=30) Application.ExitThread();
                };
                timer.Start();
                Application.Run();
                if (hook!=IntPtr.Zero) UnhookWindowsHookEx(hook);
            }
        }
    }
}
