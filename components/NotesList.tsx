import { FlatList } from "react-native";
import { ItemNote } from "@/components/ItemNote";
import type { Note } from "@/types/notes";

interface Props {
  notes: Note[];
  deleteNote: (id: string) => void;
  toggleNote: (id: string) => void;
}

export default function NotesList({ notes, deleteNote, toggleNote }: Props) {
  return (
    <FlatList
      data={notes}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{
        backgroundColor: "white",
      }}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <ItemNote
          {...item}
          deleteNote={deleteNote}
          toggleNote={toggleNote}
        />
      )}
    />
  );
}
