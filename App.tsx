import { useCallback, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  BottomSheetProvider,
  ModalBottomSheet,
} from "@swmansion/react-native-bottom-sheet";

export default function App() {
  const [index, setIndex] = useState(0);

  const openSheet = useCallback(() => setIndex(1), []);
  const closeSheet = useCallback(() => setIndex(0), []);

  return (
    <BottomSheetProvider>
      <View style={styles.screen}>
        <Text style={styles.title}>
          ModalBottomSheet: screen reader reaches the content behind the open
          sheet
        </Text>

        <Text style={styles.body}>
          Turn on VoiceOver or TalkBack, open the sheet, then keep swiping the
          reader forward past Close, the last element in the sheet.
        </Text>
        <Text style={styles.expected}>
          Expected: focus stays inside the sheet and never returns to this
          screen.
        </Text>

        <Pressable onPress={openSheet} style={styles.button}>
          <Text style={styles.buttonText}>Open sheet</Text>
        </Pressable>
      </View>

      <ModalBottomSheet
        index={index}
        onIndexChange={setIndex}
        detents={[0, "content"]}
        scrimColor="rgba(0, 0, 0, 0.5)"
        surface={<View style={styles.surface} />}
      >
        <View style={styles.sheetContent}>
          <Text style={styles.sheetTitle}>Sheet</Text>
          <Pressable onPress={closeSheet} style={styles.button}>
            <Text style={styles.buttonText}>Close</Text>
          </Pressable>
        </View>
      </ModalBottomSheet>
    </BottomSheetProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    gap: 12,
    backgroundColor: "#e9eef5",
  },
  title: {
    fontSize: 19,
    fontWeight: "700",
  },
  body: {
    fontSize: 15,
    lineHeight: 21,
  },
  expected: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: "600",
  },
  button: {
    alignSelf: "flex-start",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
    backgroundColor: "#1f6feb",
  },
  buttonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  surface: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  sheetContent: {
    padding: 20,
    paddingBottom: 40,
    gap: 10,
  },
  sheetTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
});
