#!/usr/bin/env bash
set -euo pipefail

theme=Spotinamp-Retro
source_dir=$(cd -- "$(dirname -- "$0")" && pwd)
command -v spicetify >/dev/null || { echo "Install Spicetify first and add it to PATH." >&2; exit 1; }
config_file=$(spicetify -c)
[[ -f "$config_file" ]] || { echo "Run spicetify once to initialize its configuration." >&2; exit 1; }

case "${1:-install}" in
  install)
    target="$(dirname -- "$config_file")/Themes/$theme"
    mkdir -p -- "$target"
    for asset in color.ini user.css theme.js Tiny5-OFL.txt; do
      install -m 644 -- "$source_dir/$theme/$asset" "$target/$asset"
    done
    spicetify config current_theme "$theme" color_scheme Wired inject_css 1 replace_colors 1 inject_theme_js 1
    spicetify backup apply
    ;;
  uninstall)
    if [[ "$(spicetify config current_theme)" == "$theme" ]]; then
      spicetify config current_theme "" color_scheme ""
      spicetify apply
    fi
    target="$(dirname -- "$config_file")/Themes/$theme"
    for asset in color.ini user.css theme.js Tiny5-OFL.txt; do
      rm -f -- "$target/$asset"
    done
    ;;
  *) echo "Usage: $0 [install|uninstall]" >&2; exit 2 ;;
esac
