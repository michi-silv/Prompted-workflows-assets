#!/bin/zsh
# usage: render.sh page.html out.png [scale]
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
S=${3:-1}
"$C" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=$S \
  --window-size=1080,1350 --virtual-time-budget=6000 --screenshot="$2" "file://$PWD/$1" >/dev/null 2>&1
echo "$2"
