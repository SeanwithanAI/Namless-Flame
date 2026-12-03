#!/bin/sh
# Builds the Android APK: copies the game page into the app's assets and runs Gradle.
# Needs JDK 17+, Gradle 8.9+ and the Android SDK (ANDROID_HOME). The GitHub workflow does the same on every push.
set -e
cd "$(dirname "$0")/.."
./build.sh
mkdir -p android/app/src/main/assets
cp desktop/app/index.html android/app/src/main/assets/index.html
gradle -p android assembleRelease
ls -l android/app/build/outputs/apk/release/
