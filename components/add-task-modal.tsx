import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface AddTaskModalProps {
  visible: boolean;
  onClose: () => void;
  onAddTask: (taskText: string) => void;
}

export function AddTaskModal({
  visible,
  onClose,
  onAddTask,
}: AddTaskModalProps) {
  const [taskText, setTaskText] = useState("");
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const handleAddTask = () => {
    const trimmedText = taskText.trim();

    if (trimmedText === "") {
      Alert.alert("エラー", "タスクの内容を入力してください。");
      return;
    }

    if (trimmedText.length > 100) {
      Alert.alert("エラー", "タスクは100文字以内で入力してください。");
      return;
    }

    onAddTask(trimmedText);
    setTaskText("");
    onClose();
  };

  const handleClose = () => {
    setTaskText("");
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.container}>
          <View
            style={[
              styles.modal,
              {
                backgroundColor: isDark
                  ? Colors.dark.background
                  : Colors.light.background,
              },
            ]}
          >
            <View style={styles.header}>
              <Text
                style={[
                  styles.title,
                  { color: isDark ? Colors.dark.text : Colors.light.text },
                ]}
              >
                新しいタスク
              </Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={handleClose}
              >
                <Ionicons
                  name="close"
                  size={24}
                  color={isDark ? Colors.dark.icon : Colors.light.icon}
                />
              </TouchableOpacity>
            </View>

            <View
              style={[
                styles.inputContainer,
                {
                  borderColor: isDark
                    ? Colors.dark.tabIconDefault
                    : Colors.light.tabIconDefault,
                  backgroundColor: isDark ? "#1f1f1f" : "#f8f9fa",
                },
              ]}
            >
              <TextInput
                style={[
                  styles.input,
                  { color: isDark ? Colors.dark.text : Colors.light.text },
                ]}
                value={taskText}
                onChangeText={setTaskText}
                placeholder="タスクを入力してください..."
                placeholderTextColor={
                  isDark
                    ? Colors.dark.tabIconDefault
                    : Colors.light.tabIconDefault
                }
                maxLength={100}
                multiline
                autoFocus
              />
            </View>

            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={handleClose}
              >
                <Text style={styles.cancelButtonText}>キャンセル</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.button,
                  styles.addButton,
                  { backgroundColor: taskText.trim() ? "#3b82f6" : "#d1d5db" },
                ]}
                onPress={handleAddTask}
                disabled={!taskText.trim()}
              >
                <Text
                  style={[
                    styles.addButtonText,
                    { color: taskText.trim() ? "white" : "#9ca3af" },
                  ]}
                >
                  追加
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: "90%",
    maxWidth: 400,
  },
  modal: {
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  closeButton: {
    padding: 4,
  },
  inputContainer: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 20,
    minHeight: 100,
  },
  input: {
    fontSize: 16,
    textAlignVertical: "top",
    minHeight: 80,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "#f3f4f6",
  },
  cancelButtonText: {
    color: "#6b7280",
    fontSize: 16,
    fontWeight: "500",
  },
  addButton: {
    backgroundColor: "#3b82f6",
  },
  addButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "500",
  },
});
