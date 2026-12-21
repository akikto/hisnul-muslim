# Hisnul Muslim (হিসনুল মুসলিম) – digital book

Bengali digital edition of *Hisnul Muslim* (Fortress of the Muslim): 132 chapters and 267 duas with Arabic text, Bengali transliteration, translation and every footnote. Works fully offline.

## Download / ডাউনলোড

| File | Use |
|---|---|
| [**hisnul-muslim.apk**](https://github.com/akikto/hisnul-muslim/releases/latest/download/hisnul-muslim.apk) | Install directly on an Android phone (ফোনে সরাসরি ইনস্টল করুন) |
| [**hisnul-muslim.aab**](https://github.com/akikto/hisnul-muslim/releases/latest/download/hisnul-muslim.aab) | Upload to Google Play Console |

All versions: [Releases](https://github.com/akikto/hisnul-muslim/releases)

Web version: https://akikto.github.io/hisnul-muslim/

## How the Android build works

Every push that changes the app (`index.html`, `content.json`, `fonts/`, `icons/`, `android/`) runs **Build Android app** in GitHub Actions. It bundles the web app into an offline Android app, signs it, and publishes a new release with the APK and AAB. It can also be started by hand from the Actions tab (*Run workflow*).

Signing uses two repository secrets (Settings → Secrets and variables → Actions):

- `ANDROID_KEYSTORE_BASE64` – the upload keystore, base64 encoded
- `ANDROID_KEYSTORE_PASSWORD` – its password (store and key use the same password, alias `hisnulmuslim`)

The keystore itself is never stored in this repository.

## Credits

Book by Dr. Sa‘id ibn ‘Ali ibn Wahf al-Qahtani, Bengali translation and editing by Dr. Abu Bakr Muhammad Zakaria. Quran passages from the Tanzil Quran text. Fonts: Hind Siliguri and Amiri (SIL Open Font License).
