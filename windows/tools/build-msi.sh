#!/bin/zsh
# Builds a per-user YA-Tahwel-<version>-x64.msi with msitools (wixl).
set -euo pipefail
cd "$(dirname "$0")/.."
export PATH="$HOME/.dotnet:$PATH" DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_NOLOGO=1

VERSION=$(sed -n 's:.*<Version>\(.*\)</Version>.*:\1:p' Directory.Build.props)
OUT=build/publish/app-x64

if [[ ! -f build/ffmpeg/win-x64/ffmpeg.exe ]]; then
  zsh tools/fetch-ffmpeg.sh
fi

rm -rf "$OUT"
for project in Adawat.App Adawat.Cli; do
  dotnet publish "src/$project/$project.csproj" \
    -f net10.0-windows10.0.22621.0 -c Release -r win-x64 --self-contained \
    -p:DebugType=none -p:RuntimeIdentifiers=win-x64 -o "$OUT"
done
mkdir -p "$OUT/tools"
cp build/ffmpeg/win-x64/ffmpeg.exe build/ffmpeg/win-x64/ffprobe.exe "$OUT/tools/"
cp build/ffmpeg/win-x64/LICENSE.txt "$OUT/tools/ffmpeg-LICENSE.txt"

mkdir -p build/installer
python3 installer-msi/generate-msi.py "$PWD/$OUT" "$PWD/build/YA-Tahwel.wxs" "$PWD/installer-msi/Uninstall YA Tahwel.cmd"
wixl --arch x64 --define "ProductVersion=$VERSION" --output "build/installer/YA-Tahwel-$VERSION-x64.msi" build/YA-Tahwel.wxs
cp "installer-msi/Uninstall YA Tahwel.cmd" build/installer/
(cd build/installer && shasum -a 256 "YA-Tahwel-$VERSION-x64.msi" "Uninstall YA Tahwel.cmd")
