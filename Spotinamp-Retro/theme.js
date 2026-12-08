(async function () {
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  while (!window.Spicetify?.Player?.origin || !Spicetify.Platform.LibraryAPI || !document.querySelector(".main-nowPlayingBar-container")) await wait(300);
  const {Player,Platform} = Spicetify;
  const stage = document.createElement("div");
  stage.id="wired-stage";
  const deck=document.createElement("main");
  deck.id="wired-deck";
  stage.append(deck);
  document.body.append(stage);
  new ResizeObserver(() => deck.style.setProperty("--deck-scale",Math.min(stage.clientWidth/550,(stage.clientHeight-12)/692,1.6))).observe(stage);
  const english = {
    "Предыдущий трек": "Previous track",
    "Воспроизвести": "Play",
    "Пауза": "Pause",
    "В начало и остановить": "Stop and rewind",
    "Следующий трек": "Next track",
    "Позиция трека": "Track position",
    "Громкость": "Volume",
    "Эквалайзер": "Equalizer",
    "Визуализатор звука": "Audio visualizer",
    "Режим визуализации": "Visualizer mode",
    "Импульсы": "Pulses",
    "Осциллограмма громкости": "Volume waveform",
    "Пиковый индикатор": "Peak meter",
    "Выключено": "Off",
    "Вода · Ambience": "Water · Ambience",
    "Плазма": "Plasma",
    "Звёздный тоннель": "Star tunnel",
    "Северное сияние": "Northern lights",
    "Калейдоскоп": "Kaleidoscope",
    "Лазерная сеть": "Laser grid",
    "Огненная спираль": "Fire spiral",
    "Нет анализа трека": "Track analysis unavailable",
    "Ожидание трека": "Waiting for a track",
    "Визуализатор готов": "Visualizer ready",
    "Треки": "Tracks",
    "Поиск музыки": "Search music",
    "Поиск по Spotify": "Search Spotify",
    "Очередь": "Queue",
    "Не удалось включить трек": "Could not play track",
    "Очередь пуста": "Queue is empty",
    "Очередь пока недоступна": "Queue is currently unavailable",
    "Вернуться в плеер": "Return to player",
    "Поиск музыки…": "Search music…",
    "Моя медиатека": "My library",
    "Назад ко всей медиатеке": "Back to library",
    "Развернуть медиатеку": "Expand library",
    "Свернуть медиатеку": "Collapse library",
    "♥ Любимые треки": "♥ Liked songs",
    "Загрузка…": "Loading…",
    "Назад к плейлистам": "Back to playlists",
    "Ничего не найдено": "No results",
    "Введите название трека в строке поиска": "Enter a track name to search",
    "Не удалось загрузить треки. Enter — повторить.": "Could not load tracks. Press Enter to retry.",
    "Вернуться в основное окно": "Return to main window",
    "Закрыть мини-плеер": "Close mini player",
    "Закреплённый мини-плеер": "Floating mini player",
    "Не удалось открыть закреплённое окно": "Could not open the floating window",
    "Настройки": "Settings",
    "Язык": "Language",
    "Цвет темы": "Theme color",
    "Исходный цвет": "Original color",
    "Готово": "Done"
};
  let language = localStorage.getItem("wired-language") === "en" ? "en" : "ru";
  const t = key => language === "en" ? english[key] ?? key : key;
  function part(tag,x,y,w,h,name) {
    const el=document.createElement(tag);
    Object.assign(el.style,{left:x+"px",top:y+"px",width:w+"px",height:h+"px"});
    if(name){el.dataset.label=name;el.title=t(name);el.setAttribute("aria-label",t(name));}
    deck.append(el);
    return el;
  }
  const asguName="Автоматическая Система Государственного Управления";
  const terminalTitle=part("span",18,12,266,62);
  terminalTitle.className="asgu-title";
  terminalTitle.textContent=asguName;
  const crtGlass=document.createElement("span");
  crtGlass.className="asgu-glass";
  crtGlass.setAttribute("aria-hidden","true");
  deck.append(crtGlass);
  const credit=part("span",7,438,145,24);
  credit.className="wired-credit";
  credit.textContent="by DNar";
  const brandIcon="data:image/png;base64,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";
  function trackMarquee(host){
    const doc=host.ownerDocument;
    const clip=doc.createElement("span");
    const line=doc.createElement("span");
    clip.style.cssText="display:block;overflow:hidden;white-space:nowrap";
    line.style.cssText="display:block;width:max-content";
    clip.append(line);
    host.append(clip);
    let previousDistance=-1;
    let animation;
    return text=>{
      const changed=line.textContent!==text;
      if(changed){
        line.textContent=text;
        host.title=text;
      }
      const distance=Math.max(0,line.offsetWidth-clip.clientWidth);
      if(!changed && distance===previousDistance)return;
      previousDistance=distance;
      animation?.cancel();
      if(!distance || !clip.clientWidth)return;
      const travel=distance/28*1000;
      const duration=travel*2+2400;
      const start={transform:"translateX(0)"};
      const end={transform:"translateX(-"+distance+"px)"};
      animation=line.animate([
        start,{...start,offset:1200/duration},
        {...end,offset:(1200+travel)/duration},
        {...end,offset:(2400+travel)/duration},start
      ],{duration,iterations:Infinity});
    };
  }
  const title=part("div",220,52,313,20);
  title.className="wired-display";
  const setTitle=trackMarquee(title);
  const clock=part("div",38,49,155,29);
  clock.className="wired-clock";
  const fmt=ms=>Player.formatTime(Math.max(0,Number(ms)||0));
  let stoppedUri=null;
  function stopPlayback(){
    stoppedUri=Player.data?.item?.uri??null;
    Player.pause();
    Player.seek(0);
    clock.textContent=fmt(0)+" / "+(seek.disabled?"–:––":fmt(Player.getDuration()));
    seek.value=0;
  }
  function hit(x,w,label,action){
    const el=part("button",x,176,w,36,label);
    el.className="hit";el.onclick=action;
  }
  hit(32,46,"Предыдущий трек",()=>Player.back());
  hit(78,46,"Воспроизвести",()=>Player.play());
  hit(124,46,"Пауза",()=>Player.pause());
  hit(170,46,"В начало и остановить",stopPlayback);
  hit(216,44,"Следующий трек",()=>Player.next());
  const transport=part("div",215,652,160,40);
  transport.id="wired-transport";
  function transportButton(icon,label,action){
    const button=document.createElement("button");
    button.type="button";
    button.dataset.label=label;
    button.textContent=icon;
    button.onclick=action;
    transport.append(button);
    return button;
  }
  transportButton("⏮","Предыдущий трек",()=>Player.back());
  const playPause=transportButton("⏸","Пауза",()=>Player.isPlaying()?Player.pause():Player.play());
  transportButton("■","В начало и остановить",stopPlayback);
  transportButton("⏭","Следующий трек",()=>Player.next());
  const seek=part("input",32,147,482,16,"Позиция трека");
  seek.type="range";seek.max=1000;
  seek.onchange=()=>{
    stoppedUri=null;
    Player.seek(Math.round(Player.getDuration()*seek.value/1000));
  };
  const volume=part("input",224,100,116,17,"Громкость");
  volume.type="range";volume.max=100;
  volume.oninput=()=>Player.setVolume(volume.value/100);
  const eq=Platform.EqualizerAPI;
  if(eq){
    const toggle=part("button",20,274,92,25,"Эквалайзер");
    toggle.id="wired-eq";
    const sliders=new Map();
    const slots=[18,54,90,126,162,198];
    for(const [i,band] of (await eq.getFilters()).entries()){
      const slider=part("input",slots[i],320,26,86,["60 Hz","150 Hz","400 Hz","1 kHz","2.4 kHz","15 kHz"][i]);
      Object.assign(slider,{type:"range",className:"band",min:-12,max:12,step:0.5,value:band.gain});
      const artwork=()=>{slider.style.backgroundPositionX=(Math.round((Number(slider.value)+12)*27/24)*100/27)+"%";};
      artwork();
      const frequency=part("span",slots[i]-4,409,34,26);
      frequency.className="asgu-frequency";
      const [number,unit]=slider.dataset.label.split(" ");
      frequency.textContent=number.replace(".",",")+"\n"+(unit==="Hz"?"Гц":"кГц");
      slider.updateArtwork=artwork;
      slider.oninput=()=>{artwork();eq.setFilterGain(band.key,Number(slider.value));};
      sliders.set(band.key,slider);
    }
    eq.subscribeToPresetChange(p=>p.filters.forEach(b=>{const slider=sliders.get(b.key);if(slider){slider.value=b.gain;slider.updateArtwork();}}));
    eq.subscribeToEnabledState(on=>{toggle.textContent=on?"EQ ON":"EQ OFF";toggle.setAttribute("aria-pressed",String(on));});
    toggle.onclick=()=>eq.setEnabledState(toggle.getAttribute("aria-pressed")!=="true");
  }
  const monitor=part("canvas",250,251,278,182,"Визуализатор звука");
  monitor.width=240;monitor.height=120;monitor.id="wired-monitor";
  monitor.tabIndex=0;
  monitor.setAttribute("role","button");
  function updateMonitorLabel(){
    const open=deck.classList.contains("visualizer-expanded");
    const hint=language==="en"
      ? (open?"Double-click or press Esc to return":"Double-click to expand visualizer")
      : (open?"Двойной клик или Esc — вернуться":"Двойной клик — развернуть визуализатор");
    monitor.title=hint;
    monitor.setAttribute("aria-label",t("Визуализатор звука"));
    monitor.setAttribute("aria-expanded",String(open));
  }
  function toggleMonitor(){
    deck.classList.toggle("visualizer-expanded");
    updateMonitorLabel();
    monitor.focus();
  }
  monitor.ondblclick=toggleMonitor;
  monitor.onkeydown=event=>{
    if(event.key==="Enter" || event.key===" "){
      event.preventDefault();
      event.stopPropagation();
      if(!event.repeat)toggleMonitor();
    }
  };
  window.addEventListener("keydown",event=>{
    if(event.key==="Escape" && deck.classList.contains("visualizer-expanded")){
      event.preventDefault();
      event.stopPropagation();
      toggleMonitor();
    }
  },true);
  const mode=part("select",262,406,254,25,"Режим визуализации");
  mode.id="wired-mode";
  const modeNames=["Импульсы","Осциллограмма громкости","Пиковый индикатор","Выключено","Вода · Ambience","Плазма","Звёздный тоннель","Северное сияние","Калейдоскоп","Лазерная сеть","Огненная спираль"];
  // Keep the stored IDs stable while showing Off first in both menus.
  const offId=modeNames.indexOf("Выключено");
  const modeOrder=[offId,...Array.from(modeNames.keys()).filter(id=>id!==offId)];
  for(const id of modeOrder){
    const caption=modeNames[id];
    mode.add(new Option(t(caption),caption));
  }
  let modeId=Number(localStorage.getItem("wired-viz"));
  if(!Number.isInteger(modeId) || !modeNames[modeId])modeId=0;
  mode.value=modeNames[modeId];
  mode.onchange=()=>{
    modeId=modeNames.indexOf(mode.value);
    localStorage.setItem("wired-viz",modeId);
  };
  const ctx=monitor.getContext("2d");
  let source="", analysis=null, failed=false, cursor=0, previous=0, peak=0;
  const history=new Array(80).fill(0);
  let requestId=0, attempts=0, retryAt=Infinity;
  const retryDelays=[1500,5000,15000,60000];
  function changeTrack(uri){
    requestId++;
    source=uri;analysis=null;failed=false;cursor=0;previous=0;peak=0;history.fill(0);
    attempts=0;
    retryAt=uri.startsWith("spotify:track:")?0:Infinity;
    failed=Boolean(uri) && retryAt===Infinity;
  }
  async function load(uri){
    const id=++requestId;
    retryAt=Infinity;
    let timeout;
    try{
      const data=await Promise.race([
        Spicetify.getAudioData(uri),
        new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error("Analysis timeout")),12000);})
      ]);
      if(id!==requestId)return;
      if(!data?.segments?.length)throw Error("Empty analysis");
      analysis=data.segments;
      failed=false;
    }catch{
      if(id!==requestId)return;
      if(attempts<retryDelays.length)retryAt=Date.now()+retryDelays[attempts++];
      else failed=true;
    }finally{clearTimeout(timeout);}
  }
  const field=document.createElement("canvas");
  field.width=120;field.height=54;
  const brush=field.getContext("2d");
  const pixels=brush.createImageData(120,54);
  function drawClassic(style,t,level){
    const speed=t*.7, energy=.7+.45*level;
    for(let y=0;y<54;y++)for(let x=0;x<120;x++){
      const u=(x-60)/42,v=(y-27)/27;
      const r=Math.hypot(u,v),a=Math.atan2(v,u);
      let red=0,green=0,blue=0;
      if(style===4){
        const rim=.52+.055*Math.sin(9*a+speed)+.04*Math.sin(15*a-speed*2);
        const dist=r-rim*energy;
        const core=1/(1+Math.exp(30*dist));
        const beam=Math.exp(-Math.abs(v+.025*Math.sin(6*u+speed))*19);
        const ripple=.5+.5*Math.sin(27*dist+2*Math.sin(5*a+t)-speed*3);
        red=14+core*164+beam*97+ripple*22;
        green=18+core*165+beam*110;
        blue=103+core*98+beam*81+ripple*70;
      }else if(style===5){
        const f=Math.sin(u*4+speed)+Math.cos(v*5-speed)+Math.sin(r*7-t);
        red=125+120*Math.sin(f+speed);green=90+87*Math.sin(f+2);blue=155+99*Math.cos(f*energy);
      }else if(style===6){
        const ring=Math.pow(Math.max(0,Math.cos(5/Math.max(r,.04)+t*2)),15);
        const ray=Math.pow(Math.max(0,Math.cos(30*a+2*Math.sin(a*9))),20);
        red=28+200*ring*ray;green=11+145*ring*ray;blue=34+200*(ring*.2+ray*ring)*energy;
      }else if(style===7){
        const curtain=v+.28*Math.sin(u*3+speed)+.18*Math.sin(u*7-speed);
        const glow=Math.exp(-Math.abs(curtain)*4)*(.65+.35*Math.cos(19*u+t));
        red=12+105*glow;green=22+205*glow*energy;blue=50+125*glow;
      }else if(style===8){
        const f=Math.cos(8*a+speed)*Math.sin(9*r-t)+Math.cos(13*r+4*Math.cos(6*a));
        red=115+102*Math.sin(f*2+t*.3);green=55+53*Math.cos(f*3);blue=133+120*Math.cos(f*energy);
      }else if(style===9){
        const lines=Math.min(Math.abs(Math.sin(8*u+4*v+t)),Math.abs(Math.sin(7*v-5*u-speed)));
        const glow=Math.exp(-lines*17);red=21+165*glow;green=15+220*glow*energy;blue=42+210*glow;
      }else{
        const flame=Math.pow(.5+.5*Math.sin(4*a-10*r+t*2+Math.sin(5*r-speed)),3)*Math.exp(-r*.7);
        red=20+355*flame;green=7+185*flame*flame*energy;blue=24+64*flame;
      }
      const i=4*(y*120+x);pixels.data[i]=red;pixels.data[i+1]=green;pixels.data[i+2]=blue;pixels.data[i+3]=255;
    }
    brush.putImageData(pixels,0,0);ctx.drawImage(field,0,0,240,105);
  }
  let widgetWindow=null;
  function paint(){
    if(!widgetWindow && (document.hidden||deck.classList.contains("library-expanded")))return;
    const eva=["rei","asuka","asgu","mermaid"].includes(stage.dataset.style);
    const mermaid=stage.dataset.style==="mermaid";
    const elfen=stage.dataset.style==="elfen";
    const pink=stage.dataset.style==="chobits";
    ctx.fillStyle=mermaid?"#061f2b":stage.dataset.style==="asgu"?"#14201d":elfen?"#201319":pink?"#392b34":"#04091c";ctx.fillRect(0,0,240,120);
    if(mermaid && modeId!==3){
      ctx.save();
      ctx.strokeStyle="#21515c";
      ctx.lineWidth=1;
      for(const radius of [28,56,84,112]){
        ctx.beginPath();
        ctx.arc(120,120,radius,Math.PI,2*Math.PI);
        ctx.stroke();
      }
      ctx.restore();
    }
    if(elfen){
      ctx.fillStyle="#c7a773";
      ctx.fillRect(8,108,224,1);
      for(let tick=0;tick<=40;tick++){
        ctx.fillRect(8+tick*5.55,109,1,tick%5===0?6:3);
      }
    }
    if(modeId===3)return;
    const uri=Player.data?.item?.uri??"";
    if(uri!==source)changeTrack(uri);
    if(Date.now()>=retryAt)load(uri);
    const time=Player.getProgress()/1000;
    let level=0;
    if(analysis && Player.isPlaying()){
      if(time<previous)cursor=0;
      while(cursor<analysis.length-1 && analysis[cursor+1].start<=time)cursor++;
      previous=time;
      const s=analysis[cursor],dt=time-s.start;
      const rising=dt<s.loudness_max_time;
      const from=rising?s.loudness_start:s.loudness_max;
      const to=rising?s.loudness_max:(analysis[cursor+1]?.loudness_start??s.loudness_end??from);
      const fraction=rising?dt/Math.max(.001,s.loudness_max_time):(dt-s.loudness_max_time)/Math.max(.001,s.duration-s.loudness_max_time);
      level=Math.max(0,Math.min(1,(50+from+(to-from)*Math.max(0,Math.min(1,fraction)))/50));
    }
    history.shift();history.push(level);
    if(modeId>=4){
      drawClassic(modeId,time,level);
      return;
    }

    ctx.fillStyle=elfen?"#614637":pink?"#674958":"#1a2849";
    for(let x=0;x<240;x+=12)for(let y=5;y<98;y+=10)ctx.fillRect(x,y,1,1);
    ctx.fillStyle=elfen?"#eac88c":eva?hex.value:pink?"#ffe4ec":"#89baff";ctx.strokeStyle=elfen?"#f1baae":eva?hex.value:pink?"#ffc4d8":"#93d5ff";ctx.lineWidth=2;
    if(!analysis){
      const msg=failed?t("Нет анализа трека"):t("Ожидание трека");
      ctx.font="12px monospace";ctx.fillText(msg,12,49);
    }else if(modeId===0){
      for(let i=0;i<40;i++){const h=Math.round(history[2*i+1]*78/5)*5;for(let y=0;y<h;y+=5)ctx.fillRect(6*i,87-y,4,3);}
    }else if(modeId===1){
      ctx.beginPath();history.forEach((h,i)=>i?ctx.lineTo(3*i,88-h*78):ctx.moveTo(0,88-h*78));ctx.stroke();
    }else{
      peak=Math.max(level,peak-.015);
      for(let i=0;i<24;i++){ctx.fillStyle=i<level*24?(elfen?"#dfb578":i>19?"#dbc0ff":eva?hex.value:pink?"#ffaac8":"#77baff"):elfen?"#50313b":pink?"#614753":"#152441";ctx.fillRect(i*10,33,8,32);}
      ctx.fillStyle="#fff";ctx.fillRect(Math.min(237,peak*238),29,2,40);
    }
    monitor.setAttribute("aria-label",analysis?t("Визуализатор готов"):failed?t("Нет анализа трека"):t("Ожидание трека"));
  }
  setInterval(()=>{if(!widgetWindow)paint();},65);
  const list=part("div",19,503,501,125,"Треки");list.id="wired-list";
  const search=part("input",18,636,487,37,"Поиск музыки");search.id="wired-search";search.type="search";search.placeholder=t("Поиск музыки…");
  let version=0,timer;
  let libraryOpen=false, selectedPlaylist=null;
  let queueOpen=false, queueSignature=null;
  const folder=part("button",65,91,52,36,"Очередь");
  folder.id="wired-folder";
  folder.innerHTML='<svg aria-hidden="true" width="32" height="24" viewBox="0 0 16 12" shape-rendering="crispEdges"><path fill="#9bbaff" d="M0 1h6l2 2h7v8H0z"/><path fill="#132453" d="M1 4h13v6H1z"/><path fill="#5693ec" d="M2 5h14l-2 6H0z"/><path fill="#cadcff" d="M2 5h14v1H2z"/></svg>';
  folder.onclick=()=>{
    clearTimeout(timer);
    queueOpen=!queueOpen;
    refresh();
  };
  const gear=part("button",126,91,40,36,"Настройки");
  const catalog=part("button",412,472,38,29,"Поиск по Spotify");
  catalog.className="wired-nav";
  catalog.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1ed760"/><g fill="none" stroke="#101010" stroke-linecap="round"><path d="M5.5 8.7c4.5-1.4 9.4-.9 13 1.2" stroke-width="2.2"/><path d="M6.3 12.1c3.9-1.1 8-.7 11.3 1.1" stroke-width="1.9"/><path d="M7 15.4c3.2-.8 6.5-.5 9.4 1" stroke-width="1.6"/></g></svg>';
  const returnToDeck=document.createElement("button");
  returnToDeck.id="wired-return";
  returnToDeck.hidden=true;
  document.body.append(returnToDeck);
  catalog.onclick=()=>{
    Platform.History.push("/search");
    stage.hidden=true;
    returnToDeck.textContent=t("Вернуться в плеер")+" · Spotinamp-Retro";
    returnToDeck.hidden=false;
    returnToDeck.focus();
  };
  returnToDeck.onclick=()=>{
    returnToDeck.hidden=true;
    stage.hidden=false;
    catalog.focus();
  };
  gear.className="wired-nav";
  gear.textContent="⚙";
  gear.setAttribute("aria-haspopup","dialog");
  const settings=document.createElement("dialog");
  settings.id="wired-settings";
  settings.setAttribute("aria-labelledby","wired-settings-title");
  settings.innerHTML=`<div class="wired-brand"><img class="wired-brand-icon" alt="" width="30" height="30"><div><strong>Spotinamp-Retro</strong><span>by DNar</span></div></div><h2 id="wired-settings-title"></h2>
    <label><span></span><select><option value="ru">Русский</option><option value="en">English</option></select></label>
    <label><span id="wired-style-label"></span><select id="wired-style"><option value="lain"></option><option value="chobits"></option><option value="rei"></option><option value="asuka"></option><option value="elfen"></option><option value="asgu"></option><option value="mermaid"></option></select></label>
    <label for="wired-hex"></label><div id="wired-wheel" aria-hidden="true"><i></i></div>
    <label><span id="wired-bright-label"></span><input id="wired-bright" type="range" min="0" max="100" step="0.1"></label>
    <label>HEX <input id="wired-hex" maxlength="7" spellcheck="false"></label>
    <footer><button type="button"></button><button type="button"></button></footer>`;
  settings.querySelector(".wired-brand-icon").src=brandIcon;
  document.body.append(settings);
  const languageMenu=settings.querySelector("select");
  const styleMenu=settings.querySelector("#wired-style");
  function applyStyle(){
    stage.dataset.style=styleMenu.value;
    settings.dataset.style=styleMenu.value;
  }
  const savedStyle=localStorage.getItem("wired-style");
  styleMenu.value=Array.from(styleMenu.options).some(option=>option.value===savedStyle)?savedStyle:"lain";
  applyStyle();
  styleMenu.onchange=()=>{
    applyStyle();
    loadColor();
    localStorage.setItem("wired-style",styleMenu.value);
    renderColor();
  };
  const wheel=settings.querySelector("#wired-wheel");
  const brightness=settings.querySelector("#wired-bright");
  const hex=settings.querySelector("#wired-hex");
  const [reset,done]=settings.querySelectorAll("button");
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("width","0");
  svg.setAttribute("height","0");
  svg.style.position="absolute";
  svg.innerHTML='<defs><filter id="wired-palette" color-interpolation-filters="sRGB"><feColorMatrix type="matrix"/></filter></defs>';
  document.body.append(svg);
  const matrix=svg.querySelector("feColorMatrix");
  const colorKey=()=>styleMenu.value==="lain"?"wired-hsv":`wired-${styleMenu.value}-hsv`;
  let hue,sat,value,custom;
  function loadColor(){
    const palettes={mermaid:[174,.55,.89],asgu:[39,.64,.93],elfen:[347,.57,.76],chobits:[340,0.38,0.69],rei:[190,0.51,0.88],asuka:[14,0.77,0.98]};
    const legacy=Number(localStorage.getItem("wired-hue") ?? 225);
    custom=styleMenu.value==="lain" && Number.isFinite(legacy) && legacy!==225;
    [hue,sat,value]=palettes[styleMenu.value] ?? [custom?legacy:225,1,1];
    try{
      const saved=JSON.parse(localStorage.getItem(colorKey()));
      if(Array.isArray(saved) && saved.length===3 && saved.every(Number.isFinite)){
        [hue,sat,value]=saved;
        custom=true;
      }
    }catch{}
  }
  loadColor();
  let widgetPalette=null;
  function syncWidgetPalette(){
    if(!widgetPalette)return;
    widgetPalette.matrix.setAttribute("values",matrix.getAttribute("values"));
    widgetPalette.panel.dataset.style=styleMenu.value;
    widgetPalette.panel.style.filter=stage.style.filter;
    widgetPalette.panel.style.setProperty("--accent",hex.value);
    widgetPalette.panel.style.setProperty("--opera-cover",["asgu","mermaid"].includes(styleMenu.value)?getComputedStyle(stage).getPropertyValue("--scene"):"none");
    widgetPalette.panel.style.setProperty("--chi",getComputedStyle(stage).getPropertyValue("--chi"));
  }
  function renderColor(){
    const chroma=value*sat;
    const rgb=[5,3,1].map(offset=>{
      const k=(offset+hue/60)%6;
      return value-chroma*Math.max(0,Math.min(k,4-k,1));
    });
    const color="#"+rgb.map(c=>Math.round(255*c).toString(16).padStart(2,"0")).join("");
    hex.value=color.toUpperCase();
    brightness.value=value*100;
    const radians=hue*Math.PI/180;
    wheel.style.setProperty("--x",(50+50*sat*Math.sin(radians))+"%");
    wheel.style.setProperty("--y",(50-50*sat*Math.cos(radians))+"%");
    wheel.style.setProperty("--shade",1-value);
    settings.style.setProperty("--accent",color);
    settings.style.setProperty("--hue",hue);
    // Interpolate between the skin's red shadow channel and blue highlight channel.
    // Neutral pixels retain their original intensity, pure blue maps to the chosen RGB.
    matrix.setAttribute("values",rgb.map(c=>[1-c,0,c,0,0].join(" ")).join(" ")+" 0 0 0 1 0");
    stage.style.setProperty("--accent",color);
    stage.style.filter=custom && styleMenu.value==="lain"?"url(#wired-palette)":"";
    syncWidgetPalette();
  }
  function commitColor(){
    custom=true;
    renderColor();
    localStorage.setItem(colorKey(),JSON.stringify([hue,sat,value]));
  }
  function pick(event){
    const box=wheel.getBoundingClientRect();
    const x=(event.clientX-box.left)/box.width*2-1,y=(event.clientY-box.top)/box.height*2-1;
    sat=Math.min(1,Math.hypot(x,y));
    if(sat>0)hue=(Math.atan2(x,-y)*180/Math.PI+360)%360;
    commitColor();
  }
  wheel.onpointerdown=e=>{wheel.setPointerCapture(e.pointerId);pick(e);};
  wheel.onpointermove=e=>{if(wheel.hasPointerCapture(e.pointerId))pick(e);};
  brightness.oninput=()=>{value=Number(brightness.value)/100;commitColor();};
  hex.onchange=()=>{
    const match=/^#?([0-9a-f]{6})$/i.exec(hex.value.trim());
    if(!match){renderColor();return;}
    const [r,g,b]=match[1].match(/../g).map(pair=>parseInt(pair,16)/255);
    value=Math.max(r,g,b);
    const delta=value-Math.min(r,g,b);
    sat=value?delta/value:0;
    if(delta){
      const sector=value===r?(g-b)/delta:value===g?2+(b-r)/delta:4+(r-g)/delta;
      hue=(sector*60+360)%360;
    }
    commitColor();
  };
  reset.onclick=()=>{
    localStorage.removeItem(colorKey());
    if(styleMenu.value==="lain")localStorage.removeItem("wired-hue");
    loadColor();
    renderColor();
  };
  renderColor();
  done.onclick=()=>settings.close();
  gear.onclick=()=>settings.showModal();
  function applyLanguage(){
    settings.lang=deck.lang=language;
    languageMenu.value=language;
    settings.querySelector("h2").textContent=t("Настройки");
    settings.querySelector("label span").textContent=t("Язык");
    settings.querySelector("#wired-style-label").textContent=language==="en"?"Style":"Стиль";
    styleMenu.options[0].textContent=language==="en"?"Lain":"Лейн";
    styleMenu.options[1].textContent=language==="en"?"Chobits":"Чобиты";
    styleMenu.options[2].textContent=language==="en"?"Evangelion · Rei":"Евангелион · Рей";
    styleMenu.options[6].textContent=language==="en"?"The Little Mermaid · Victor Argonov":"Русалочка · Виктор Аргонов";
    styleMenu.options[5].textContent=language==="en"?"2032 · The Legend of the Unfulfilled Future":"2032 · Легенда о несбывшемся грядущем";
    styleMenu.options[4].textContent=language==="en"?"Elfen Lied":"Эльфен Лид";
    styleMenu.options[3].textContent=language==="en"?"Evangelion · Asuka":"Евангелион · Аска";
    settings.querySelector("label[for]").textContent=t("Цвет темы");
    settings.querySelector("#wired-bright-label").textContent=language==="en"?"Brightness":"Яркость";
    reset.textContent=t("Исходный цвет");
    done.textContent=t("Готово");
    deck.dataset.library=t("Моя медиатека")+" · by DNar";
    for(const el of deck.querySelectorAll("[data-label]")){
      el.title=t(el.dataset.label);
      el.setAttribute("aria-label",el.title);
    }
    updateMonitorLabel();
    for(const option of mode.options)option.textContent=t(option.value);
    search.placeholder=t("Поиск музыки…");
    if(expanded)expand.setAttribute("aria-label",expand.title=t("Свернуть медиатеку"));
  }
  languageMenu.onchange=()=>{
    language=languageMenu.value;
    localStorage.setItem("wired-language",language);
    applyLanguage();
    refresh();
  };
  const back=part("button",12,472,38,29,"Назад ко всей медиатеке");
  back.className="wired-nav wired-back";
  back.textContent="◀";
  back.onclick=()=>{
    clearTimeout(timer);
    queueOpen=false;
    selectedPlaylist=null;
    libraryOpen=true;
    search.value="";
    refresh();
  };
  let expanded=false;
  const expand=part("button",500,472,38,29,"Развернуть медиатеку");
  expand.className="wired-nav wired-expand";
  expand.textContent="⛶";
  expand.onclick=()=>{
    expanded=!expanded;
    deck.classList.toggle("library-expanded",expanded);
    const label=expanded?t("Свернуть медиатеку"):t("Развернуть медиатеку");
    expand.title=label;
    expand.setAttribute("aria-label",label);
    expand.textContent=expanded?"▣":"⛶";
    if(expanded && !queueOpen && !selectedPlaylist && !libraryOpen && !search.value.trim()){
      back.click();
    }
  };
  const widget=part("button",456,472,38,29,"Закреплённый мини-плеер");
  widget.className="wired-nav";
  widget.innerHTML='<svg width="23" height="19" viewBox="0 0 24 20" fill="none" aria-hidden="true" focusable="false"><rect x="1.5" y="2" width="21" height="16" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M5 6l6 4-6 4z" fill="currentColor"/><path d="M14 8h5m-5 4h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  widget.setAttribute("aria-pressed","false");
  widget.onclick=async()=>{
    if(widgetWindow){widgetWindow.close();return;}
    let pip;
    widget.disabled=true;
    try{
      pip=await window.documentPictureInPicture.requestWindow({width:314,height:256,preferInitialWindowPlacement:true});
      const doc=pip.document;
      doc.title="Spotinamp-Retro · by DNar";
      const fav=doc.createElement("link");fav.rel="icon";fav.href=brandIcon;doc.head.append(fav);
      const style=doc.createElement("style");
      style.textContent=`
        *{box-sizing:border-box}
        body{margin:0}
        main{position:relative;height:100vh;display:grid;grid-template-rows:minmax(0,1fr) auto;background:#04091c;color:#d2dfff;font:12px Consolas,monospace}
        canvas{width:100%;height:100%;image-rendering:pixelated;border:2px inset #6977a4}
        footer{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:5px;padding:4px;background:#061350}
        .track{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
        nav{display:flex;gap:2px}
        button{width:25px;height:25px;padding:0;background:#142957;color:inherit;border:2px outset #6278a9;cursor:pointer;font:14px "Segoe UI Symbol",sans-serif}
        .return-widget,.close-widget{position:absolute;top:6px;right:6px;width:26px;height:26px;font:20px/1 Consolas,monospace}
        .return-widget{right:36px}
        .widget-mode{position:absolute;top:6px;right:66px;width:28px;height:26px;box-sizing:border-box;display:grid;place-items:center;background:#142957;border:2px outset #6278a9;color:#d2dfff;font:17px Consolas,monospace}
        .widget-mode:focus-within{outline:2px solid currentColor}
        .widget-mode select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
        .close-widget:hover{background:#59304c}
        .pip-credit{position:absolute;bottom:38px;left:6px;padding:2px 6px;font:10px/1.2 Consolas,monospace;color:#d2dfff;opacity:.78;pointer-events:none;background:#04091cbb;border-radius:3px}
        button:active{border-style:inset}
        main[data-style=chobits]{padding:35px 5px 0;background:color-mix(in srgb,var(--accent) 25%,#fff5ed);color:#4b303c}
        main[data-style=chobits]::before{content:"CHOBITS";position:absolute;top:2px;left:6px;height:31px;padding-left:36px;background:var(--chi) left center/31px auto no-repeat;image-rendering:pixelated;font:bold 12px/31px Consolas,monospace;letter-spacing:1px}
        main[data-style=chobits] canvas{border-color:color-mix(in srgb,var(--accent) 55%,#c9abb4);border-radius:5px}
        main[data-style=chobits] footer{background:#fff5ee}
        main[data-style=chobits] :is(button,.widget-mode){background:color-mix(in srgb,var(--accent) 23%,#fff8f1);border-color:color-mix(in srgb,var(--accent) 50%,#d1aab5);color:#4b303c;border-radius:4px}
        main:is([data-style=rei],[data-style=asuka]){padding-top:27px;background:#131821;color:#f0f3f5;border-top:3px solid var(--accent)}
        main[data-style=rei]::before,main[data-style=asuka]::before{position:absolute;top:3px;left:8px;color:var(--accent);font:bold 12px monospace;letter-spacing:2px;content:"EVA-00 / REI"}
        main[data-style=asuka]::before{content:"EVA-02 / ASUKA"}
        main:is([data-style=rei],[data-style=asuka]) footer{background:color-mix(in srgb,var(--accent) 15%,#101418);border-top:2px solid var(--accent);color:#f3f5f6}
        main:is([data-style=rei],[data-style=asuka]) :is(button,.widget-mode){background:color-mix(in srgb,var(--accent) 25%,#101418);border:1px solid color-mix(in srgb,var(--accent) 70%,#555);color:#fff}
        main:is([data-style=rei],[data-style=asuka]) button:hover{background:color-mix(in srgb,var(--accent) 40%,#101418)}
        main:is([data-style=rei],[data-style=asuka]) button:active{box-shadow:inset 0 1px 3px #000}
        main:is([data-style=rei],[data-style=asuka]) time{color:color-mix(in srgb,var(--accent) 65%,white)}
        main[data-style=mermaid]{padding:34px 6px 4px 26%;background:linear-gradient(90deg,transparent,#071f2c 75%),var(--opera-cover) left center/auto 100% no-repeat #071f2c;color:#d4f6ec;border-top:2px solid var(--accent)}
        main[data-style=mermaid] canvas{border:1px solid #589295;border-radius:12px 3px}
        main[data-style=mermaid] footer{margin-left:-35%;background:#092634;border-top:1px solid #76b6af}
        main[data-style=mermaid] :is(button,.widget-mode){background:#164251;color:#d4f6ec;border:1px solid #56838a;border-radius:5px}
        main[data-style=asgu]{padding:34px 5px 4px 24%;background:var(--opera-cover) 43% center/cover #271f2c;color:#f3dfb2;border-top:3px solid #af4638}
        main[data-style=asgu]::before{content:attr(data-terminal);position:absolute;top:3px;left:6px;right:102px;background:#271f2c;color:#ffe2af;font:600 11px/13px Consolas,monospace}
        main[data-style=asgu]::after{content:"";pointer-events:none;position:absolute;inset:0;z-index:100;box-sizing:border-box;border-radius:inherit;
  background-image:
    linear-gradient(180deg,transparent 0%,#defbd610 48%,#cfedbe19 72%,transparent 100%),
    repeating-linear-gradient(0deg,#08051050 0 1px,transparent 1px 3px),
    repeating-linear-gradient(90deg,#ff50451a 0 1px,#75ff8321 1px 2px,#518cff20 2px 3px),
    radial-gradient(ellipse at 50% 48%,transparent 53%,#130e1659 83%,#090710c7 100%),
    radial-gradient(ellipse at 30% -24%,#e8ffea28,transparent 60%);
  background-size:100% 18%,auto,auto,auto,auto;
  background-repeat:no-repeat,repeat,repeat,no-repeat,no-repeat;
  background-position:0 -25%,0 0,0 0,center,center;
  box-shadow:inset 0 0 0 2px #100f13,inset 0 0 0 4px #302a2b99,inset 0 0 18px 5px #0e0c138c;
  border-radius:inherit;}
main[data-style=asgu]{border-radius:10px;overflow:hidden}
@keyframes asgu-sweep{
  from{background-position:0 -25%,0 0,0 0,center,center}
  to{background-position:0 125%,0 0,0 0,center,center}
}
@media(prefers-reduced-motion:no-preference){
  main[data-style=asgu]::after{animation:asgu-sweep 9s linear infinite}
}

        main[data-style=asgu] canvas{border:1px solid #cb9a71}main[data-style=asgu] footer{margin-left:-29%;background:#2a202a;color:#ffe2af;border-top:2px solid #d95538}
        main[data-style=asgu] :is(button,.widget-mode){background:#35423a;color:#fff0c9;border:1px solid #a59572}
        main[data-style=elfen]{
          --brass:#c6a371;--wood:repeating-linear-gradient(3deg,#402825 0 2px,#442c29 3px 5px,#3c2525 6px 9px);
          padding:44px 12px 10px;gap:7px;border:3px ridge #8e654d;border-radius:12px;
          color:#f8e6c6;background:linear-gradient(110deg,#823b2822,#12090c55),var(--wood);
          box-shadow:inset 0 0 0 1px #201316,inset 0 0 12px #160e12;font:13px Georgia,serif
        }
        main[data-style=elfen]::before{
          content:"";position:absolute;inset:10px 108px auto 13px;height:20px;border-radius:12px;
          border:2px solid #392321;background:repeating-linear-gradient(0deg,#160f11 0 2px,#795848 3px,#472f2b 4px);
          box-shadow:0 1px #ad8060,inset 0 2px 3px #201113
        }
        main[data-style=elfen] canvas{min-height:0;border:4px ridge #ba9866;border-radius:15px 15px 6px 6px}
        main[data-style=elfen] footer{
          grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"track track" "controls time";
          gap:5px;padding:5px 8px;border:1px solid #816349;border-radius:5px;background:#302022
        }
        main[data-style=elfen] .track{grid-area:track;color:#f4dbae;border-bottom:1px solid #72553f;padding-bottom:3px}
        main[data-style=elfen] nav{grid-area:controls;gap:3px}
        main[data-style=elfen] time{grid-area:time;font-variant-numeric:tabular-nums}
        main[data-style=elfen] :is(button,.widget-mode){
          border:1px solid #ac8b65;border-radius:50%;background:radial-gradient(circle at 34% 26%,#6e5143,#39282a 68%);
          box-shadow:0 2px 2px #170f10,inset 0 1px #a88762;color:#f5dcad
        }
        main[data-style=elfen] nav button{border-radius:4px;background:linear-gradient(#e9d8b7,#baa381 78%,#9a815f);color:#322322}
        main[data-style=elfen] button:active{box-shadow:inset 0 2px 4px #291a18}
        @media(max-height:170px){main[data-style=elfen]{padding-top:32px;gap:3px}main[data-style=elfen] footer{gap:2px;padding:2px 5px}}
        .widget-mode select{color-scheme:light;color:#291c20;background-color:#fff8ee}
        .widget-mode option{color:#291c20;background-color:#fff8ee}
        main{user-select:none}
        time{white-space:nowrap}
        @media(max-width:270px){footer{grid-template-columns:1fr auto}.track{grid-column:1/-1}}
      `;
      doc.head.append(style);
      const screen=doc.createElement("canvas");
      screen.width=monitor.width;
      screen.height=monitor.height;
      const panel=doc.createElement("main");
      panel.dataset.terminal=asguName;
      panel.style.cursor="grab";
      panel.style.touchAction="none";
      let drag=null;
      panel.onpointerdown=event=>{
        if(event.button!==0 || !event.isPrimary || drag)return;
        if(event.target.closest("button, .widget-mode, select"))return;
        panel.setPointerCapture(event.pointerId);
        drag={id:event.pointerId,x:event.screenX-pip.screenX,y:event.screenY-pip.screenY};
        panel.style.cursor="grabbing";
        event.preventDefault();
      };
      panel.onpointermove=event=>{
        if(drag?.id===event.pointerId){
          pip.moveTo(event.screenX-drag.x,event.screenY-drag.y);
        }
      };
      panel.onpointerup=panel.onpointercancel=panel.onlostpointercapture=event=>{
        if(drag?.id!==event.pointerId)return;
        drag=null;
        panel.style.cursor="grab";
        if(panel.hasPointerCapture(event.pointerId))panel.releasePointerCapture(event.pointerId);
      };
      const surface=screen.getContext("2d");
      const footer=doc.createElement("footer");
      const name=doc.createElement("span");
      name.className="track";
      const setWidgetTitle=trackMarquee(name);
      const controls=doc.createElement("nav");
      const buttons=Array.from(transport.children,original=>{
        const button=doc.createElement("button");
        button.onclick=()=>original.click();
        controls.append(button);
        return [button,original];
      });
      const time=doc.createElement("time");
      footer.append(name,controls,time);
      const closeButton=doc.createElement("button");
      closeButton.type="button";
      closeButton.className="close-widget";
      closeButton.textContent="×";
      closeButton.title=t("Закрыть мини-плеер");
      closeButton.setAttribute("aria-label",closeButton.title);
      closeButton.onclick=()=>pip.close();
      const returnButton=doc.createElement("button");
      returnButton.type="button";
      returnButton.className="return-widget";
      returnButton.textContent="⛶";
      returnButton.title=t("Вернуться в основное окно");
      returnButton.setAttribute("aria-label",returnButton.title);
      returnButton.onclick=()=>{
        if(expanded)expand.click();
        if(deck.classList.contains("visualizer-expanded"))toggleMonitor();
        window.focus();
        Platform.FocusMainWindowAPI?.focusMainWindow?.();
        widget.focus();
        pip.close();
      };
      const paletteSvg=doc.importNode(svg,true);
      const modeButton=doc.createElement("label");
      modeButton.className="widget-mode";
      modeButton.textContent="∿";
      const widgetMode=doc.createElement("select");
      for(const option of mode.options)widgetMode.append(doc.importNode(option,true));
      modeButton.append(widgetMode);
      widgetMode.onchange=()=>{
        mode.value=widgetMode.value;
        mode.dispatchEvent(new Event("change"));
      };
      const pipCredit=doc.createElement("span");pipCredit.className="pip-credit";pipCredit.textContent="Spotinamp-Retro · by DNar";
      panel.append(screen,footer,pipCredit,modeButton,returnButton,closeButton);
      doc.body.append(paletteSvg,panel);
      widgetPalette={matrix:paletteSvg.querySelector("feColorMatrix"),panel};
      syncWidgetPalette();
      widgetWindow=pip;
      widget.setAttribute("aria-pressed","true");
      const frame=()=>{
        paint();
        surface.drawImage(monitor,0,0);
      };
      const refreshFooter=()=>{
        update();
        setWidgetTitle(title.title);
        if(widgetMode.value!==mode.value)widgetMode.value=mode.value;
        if(widgetMode.lang!==language){
          widgetMode.lang=language;
          widgetMode.setAttribute("aria-label",t("Режим визуализации"));
          for(const option of widgetMode.options)option.textContent=t(option.value);
        }
        widgetMode.title=t("Режим визуализации")+" · "+t(mode.value);
        time.textContent=clock.textContent;
        for(const [button,original] of buttons){
          button.textContent=original.textContent;
          button.title=original.title;
          button.setAttribute("aria-label",original.title);
        }
      };
      pip.addEventListener("pagehide",()=>{
        widgetPalette=null;
        widgetWindow=null;
        widget.setAttribute("aria-pressed","false");
      },{once:true});
      frame();
      refreshFooter();
      pip.setInterval(frame,65);
      pip.setInterval(refreshFooter,650);
    }catch(error){
      pip?.close();
      console.warn("Spotinamp-Retro mini player",error);
      Spicetify.showNotification(t("Не удалось открыть закреплённое окно"),true);
    }finally{
      widget.disabled=false;
    }
  };
  applyLanguage();
  function libraryRow(name,action){
    const button=document.createElement("button");
    button.textContent=name;
    button.onclick=action;
    list.append(button);
  }
  async function showLibrary(id){
    const root=await Platform.RootlistAPI.getContents();
    if(id!==version)return;
    list.replaceChildren();
    libraryRow(t("♥ Любимые треки"),()=>{libraryOpen=false;refresh();});
    function add(items){
      for(const entry of items??[]){
        if(entry.type==="folder"){add(entry.items);continue;}
        if(!entry.uri?.includes(":playlist:"))continue;
        libraryRow(entry.name,()=>{selectedPlaylist=entry;refresh();});
      }
    }
    add(root.items);
  }
  function renderQueue(){
    const queue=Spicetify.Queue;
    const current=queue?.track??Player.data?.item;
    const previous=queue?.prevTracks??[];
    const items=[...previous,...(current?[current]:[]),...(queue?.nextTracks??[])];
    const rows=items.map((item,index)=>{
      const track=item.contextTrack??item;
      const meta=track.metadata??{};
      const ms=Number(meta.duration??meta.duration_ms??track.duration?.milliseconds??track.duration);
      const context=meta.context_uri??Player.data?.context?.uri;
      return {name:[meta.artist_name,meta.title??track.name??track.uri].filter(Boolean).join(" — "),
        duration:ms>0?fmt(ms):"–:––",uri:track.uri,uid:track.uid,
        context:item.provider==="queue"||meta.is_queued==="true"?null:context,
        playing:Boolean(current)&&index===previous.length};
    });
    const empty=t(queue?"Очередь пуста":"Очередь пока недоступна");
    const signature=JSON.stringify([rows,empty]);
    if(signature===queueSignature)return;
    queueSignature=signature;
    list.replaceChildren();
    for(const [index,{name,duration,uri,uid,context,playing}] of rows.entries()){
      const row=document.createElement("button");
      row.type="button";
      row.className="wired-queue-row";
      row.disabled=!uri;
      row.setAttribute("aria-current",String(playing));
      row.onclick=async()=>{
        if(playing){Player.seek(0);if(!Player.isPlaying())Player.play();return;}
        try{
          if(context&&/^spotify:(album|playlist|artist|collection):?/.test(context)){
            await Player.playUri(context,{}, {skipTo:uid?{uid,uri}:{uri}});
          }else await Player.playUri(uri);
        }catch{Spicetify.showNotification(t("Не удалось включить трек"),true);}
      };
      const title=document.createElement("span");
      title.textContent=(playing?"▶ ":"")+(index+1)+". "+name;
      title.title=name;
      const time=document.createElement("span");
      time.textContent=duration;
      row.append(title,time);
      list.append(row);
    }
    if(!rows.length)list.textContent=empty;
  }
  async function refresh(){
    const id=++version,q=search.value.trim();
    search.hidden=queueOpen;
    deck.classList.toggle("queue-open",queueOpen);
    folder.setAttribute("aria-pressed",String(queueOpen));
    deck.dataset.library=t(queueOpen?"Очередь":"Моя медиатека");
    queueSignature=null;
    if(queueOpen){renderQueue();return;}
    list.textContent=t("Загрузка…");
    try{
      let tracks;
      if(!q && libraryOpen && !selectedPlaylist){await showLibrary(id);return;}
      if(!q){
        const playlistUri=selectedPlaylist?.uri;
        const limit=playlistUri?200:100;
        tracks=[];
        for(let offset=0;id===version;){
          const page=playlistUri
            ? await Platform.PlaylistAPI.getContents(playlistUri,{offset,limit})
            : await Platform.LibraryAPI.getTracks({offset,limit});
          const rows=page.items??[];
          if(!rows.length)break;
          tracks.push(...rows.map(row=>row.track??row));
          offset+=rows.length;
          const total=page.totalLength??page.total;
          if(total!=null && offset>=total)break;
        }
      }else{
        const def=Spicetify.GraphQL.Definitions.searchTracks || {name:"searchTracks",operation:"query",sha256Hash:"b02683192a98dde7966b5e6655a79eeb62713eab703eda9902c932818dd52751"};
        const res=await Spicetify.GraphQL.Request(def,{searchTerm:q,offset:0,limit:50,numberOfTopResults:5,includePreReleases:false,includeAudiobooks:false,includeAuthors:false,includeAlbumPreReleases:false,includeEpisodeContentRatingsV2:false});
        tracks=res.data.searchV2.tracksV2.items.map(row=>row.item?.data??row.data??row);

      }
      if(id!==version)return;
      list.replaceChildren();
      for(const track of tracks.filter(t=>t?.uri?.startsWith("spotify:track:"))){
        const btn=document.createElement("button");
        const artists=track.artists?.items??track.artists??[];
        btn.textContent=(list.childElementCount+1)+". "+artists.map(a=>a.profile?.name??a.name).filter(Boolean).join(", ")+" — "+(track.name??track.title);
        btn.dataset.uri=track.uri;
        btn.onclick=()=>Player.playUri(track.uri);
        list.append(btn);
      }
      if(!list.childElementCount)list.textContent=q?t("Ничего не найдено"):t("Введите название трека в строке поиска");
    }catch{if(id===version)list.textContent=t("Не удалось загрузить треки. Enter — повторить.");}
  }
  search.oninput=()=>{queueOpen=false;libraryOpen=false;selectedPlaylist=null;version++;clearTimeout(timer);timer=setTimeout(refresh,320);};
  search.onkeydown=e=>{if(e.key==="Enter"){clearTimeout(timer);refresh();}};
  refresh();
  function update(){
    const playing=Player.isPlaying();
    playPause.textContent=playing?"⏸":"▶";
    playPause.dataset.label=playing?"Пауза":"Воспроизвести";
    playPause.title=t(playPause.dataset.label);
    playPause.setAttribute("aria-label",playPause.title);
    const track=Player.data?.item;
    setTitle([track?.metadata?.artist_name,track?.name].filter(Boolean).join(" — "));
    const duration=track?.uri?Player.getDuration():0;
    const canSeek=Number.isFinite(duration) && duration>0;
    if(playing || stoppedUri!==track?.uri)stoppedUri=null;
    const reported=canSeek && !stoppedUri?Player.getProgress():0;
    const progress=Number.isFinite(reported)?Math.min(duration || 0,Math.max(0,reported)):0;
    const elapsed=fmt(progress);
    const total=canSeek?fmt(duration):"–:––";
    clock.textContent=elapsed+" / "+total;
    clock.style.fontSize=clock.textContent.length>13 ? "15px" : "20px";
    seek.disabled=!canSeek;
    if(!canSeek || !seek.matches(":active"))seek.value=canSeek?1000*progress/duration:0;
    if(document.activeElement!==volume)volume.value=100*Player.getVolume();
    if(queueOpen)renderQueue();
    else for(const btn of list.children)btn.setAttribute("aria-current",String(btn.dataset.uri===track?.uri));
  }
  setInterval(update,650);
})();





