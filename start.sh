#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")"
echo "StudyOS is starting at http://localhost:8000"
echo "Keep this terminal open while using the app."
python3 -m http.server 8000
