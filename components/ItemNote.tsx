import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import type { Note } from "@/types/notes";

interface ItemNoteProps extends Note {
  deleteNote: (id: string) => void;
  toggleNote: (id: string) => void;
}

export const ItemNote = ({
  id,
  text,
  completed,
  deleteNote,
  toggleNote,
}: ItemNoteProps) => {
  return (
    <View style={[styles.noteItem, completed && styles.noteItemCompleted]}>
      <View style={styles.noteContent}>
        <TouchableOpacity onPress={() => toggleNote(id)}>
          <View style={[styles.checkbox, completed && styles.checkboxChecked]}>
            {completed && <Text style={styles.checkmark}>✓</Text>}
          </View>
        </TouchableOpacity>

        <Text style={[styles.noteText, completed && styles.noteTextCompleted]}>
          {text}
        </Text>

        <TouchableOpacity onPress={() => deleteNote(id)}>
          <AntDesign name="delete" size={24} color="red" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  noteItem: {
    backgroundColor: "#fff",
    padding: 16,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: "#3b82f6",
  },
  noteItemCompleted: {
    backgroundColor: "#89e889ff",
    borderLeftColor: "#148c40ff",
  },
  noteContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#3b82f6",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: "#22c55e",
    borderColor: "#22c55e",
  },
  checkmark: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  noteText: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  noteTextCompleted: {
    color: "#9e9c9cff",
    textDecorationLine: "line-through",
  },
});
