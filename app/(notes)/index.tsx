import { StyleSheet, Text, View } from "react-native";
import { useState } from "react";

import NotesList from "@/components/NotesList";
import ModalNotes from "@/components/ModalNotes";
import CustomButton from "@/components/CustomButton";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { Note } from "@/types/notes";

export default function NotesScreen() {
  const insets = useSafeAreaInsets();

  const [notes, setNotes] = useState<Note[]>([
    { id: "1", text: "Перший модуль", completed: false },
    { id: "2", text: "Другий модуль", completed: false },
  ]);

  const [textNote, setTextNote] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  const addNote = () => {
    if (!textNote) return;

    setNotes(prev => [
      ...prev,
      { id: Date.now().toString(), text: textNote, completed: false },
    ]);

    setTextNote("");
    setModalVisible(false);
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const toggleNote = (id: string) => {
    setNotes(prev =>
      prev.map(n =>
        n.id === id ? { ...n, completed: !n.completed } : n
      )
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.title}>Список заміток</Text>

      <NotesList
        notes={notes}
        deleteNote={deleteNote}
        toggleNote={toggleNote}
      />

      <CustomButton
        title="Додати замітку"
        onPress={() => setModalVisible(true)}
      />

      <ModalNotes
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        textNote={textNote}
        setTextNote={setTextNote}
        addNote={addNote}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 20,
    textAlign: "center",
    marginBottom: 20,
  },
});
