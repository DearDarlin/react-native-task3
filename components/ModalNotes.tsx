import { Modal, StyleSheet, TextInput, View, Text } from "react-native";
import CustomButton from "./CustomButton";

interface Props {
  modalVisible: boolean;
  setModalVisible: (v: boolean) => void;
  textNote: string;
  setTextNote: (v: string) => void;
  addNote: () => void;
}

export default function ModalNotes({
  modalVisible,
  setModalVisible,
  textNote,
  setTextNote,
  addNote,
}: Props) {
  return (
    <Modal animationType="slide" transparent visible={modalVisible}>
      <View style={styles.modalWrapper}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Нова замітка</Text>

          <TextInput
            style={styles.input}
            value={textNote}
            onChangeText={setTextNote}
            placeholder="Введіть текст..."
          />

          <CustomButton
            title="Добавити"
            onPress={addNote}
            variant="primary"
          />

          <CustomButton
            title="Відміна"
            onPress={() => setModalVisible(false)}
            variant="secondary"
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "85%",
    backgroundColor: "#bbeff7ff",
    padding: 20,
    borderRadius: 10,
  },
  modalTitle: {
    fontSize: 25,
    marginBottom: 10,
    textAlign: "center",
  },
  input: {
    height: 40,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 20,
  },
});
