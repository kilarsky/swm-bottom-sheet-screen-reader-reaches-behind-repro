# The screen reader reaches the screen behind an open `ModalBottomSheet`

Open the sheet and the reader still gets out of it two ways. Swipe forward past the last
element and focus keeps going onto the screen underneath. Or touch the backdrop and the
reader picks up whatever background element sits under your finger.

## Versions

| Package                                | Version |
| -------------------------------------- | ------- |
| `@swmansion/react-native-bottom-sheet` | 0.16.2  |
| `expo`                                 | 57.0.15 |
| `react-native`                         | 0.86.2  |
| `react`                                | 19.2.3  |

Recorded on iOS 26.5 and on Android 11.

## Run

The sheet is a native module, so this needs a development build.

```sh
npm install
npm run ios       # or: npm run android
```

## Steps

1. Turn VoiceOver or TalkBack on, then tap **Open sheet**.
2. Put reader focus on the **Sheet** heading, then swipe forward past **Close**, the
   last element in the sheet.
3. Then try the other route: touch the backdrop above the sheet.

## Expected

Focus stays in the sheet.

## Actual

Both routes reach the background on both platforms.
