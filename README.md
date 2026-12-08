# Spotinamp-Retro

Spotinamp-Retro is a Winamp-inspired Spicetify theme by DNar for Spotify on Windows and Linux. Browse your queue, watch the audio visualizer, or pop out the mini-player. Open the player settings to switch skins.

![Serial Experiments Lain player with its floating visualizer and playback controls](docs/screenshots/lain.png)

## Skin gallery

Select a skin to see the player and its matching mini-player at full size.

| Serial Experiments Lain | Chobits |
| --- | --- |
| [![Lain player and mini-player](docs/screenshots/lain.png)](docs/screenshots/lain.png) | [![Chobits player and mini-player](docs/screenshots/chobits.png)](docs/screenshots/chobits.png) |
| **Evangelion · Rei** | **Evangelion · Asuka** |
| [![Rei player and EVA-00 widget](docs/screenshots/rei.png)](docs/screenshots/rei.png) | [![Asuka player and EVA-02 widget](docs/screenshots/asuka.png)](docs/screenshots/asuka.png) |
| **Elfen Lied** | |
| [![Elfen Lied player and vintage radio widget](docs/screenshots/elfen.png)](docs/screenshots/elfen.png) | |

## Install on Linux

Use the native Spotify desktop client and a working [Spicetify installation](https://spicetify.app/docs/getting-started/). Open Spotify once and close it. Download the [Linux archive](https://github.com/Zknar/Spotinamp-Retro/releases/download/v0.2.0-linux-beta/Spotinamp-Retro-linux.tar.gz), then run the following as your desktop user.

```bash
tar -xzf Spotinamp-Retro-linux.tar.gz
cd Spotinamp-Retro
./install-linux.sh
```

Start Spotify normally. The floating mini-player requires Document Picture-in-Picture support in Spotify. Automatic minimization and compact window sizing use the Windows-only helper. Run `./install-linux.sh uninstall` to remove the theme and select the default appearance.

## Install on Windows

1. Open Spotify and sign in once.
2. Download [Spotinamp-Retro.zip](https://github.com/Zknar/Spotinamp-Retro/releases/download/v0.1.0-beta/Spotinamp-Retro.zip) and extract the entire archive.
3. Run `Install Spotinamp-Retro.cmd`. If you need Spicetify, the installer will offer to install it.
4. Launch Spotify from the **Spotinamp-Retro** desktop shortcut. Use this shortcut if you installed Spotify from the Microsoft Store.

To restore the standard player, run `Uninstall Spotinamp-Retro.cmd`. The [Windows installation guide](START%20HERE.txt) also covers manual installation and recovery after a Spotify update.

## Source and credits

The [theme folder](Spotinamp-Retro/) contains the styles and player controls. The installer builds the Windows mini-player helper from [WiredWindow.cs](WiredWindow.cs).

Original Winamp skin by Nasgaroth (2002–2003). Tiny5 is distributed under the [SIL Open Font License](Spotinamp-Retro/Tiny5-OFL.txt).
