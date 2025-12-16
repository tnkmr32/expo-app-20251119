import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import React, { useRef } from "react";
import {
  Alert,
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { PanGestureHandler, State } from "react-native-gesture-handler";

export interface TodoTask {
  taskId: string;
  taskText: string;
  isCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface TodoItemProps {
  task: TodoTask;
  onToggleComplete: (taskId: string) => void;
  onDelete: (taskId: string) => void;
}

export function TodoItem({ task, onToggleComplete, onDelete }: TodoItemProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const translateX = useRef(new Animated.Value(0)).current;
  const isSwipedRef = useRef(false);

  const handleDelete = () => {
    Alert.alert("タスクを削除", "本当にこのタスクを削除しますか？", [
      {
        text: "キャンセル",
        style: "cancel",
      },
      {
        text: "削除",
        style: "destructive",
        onPress: () => onDelete(task.taskId),
      },
    ]);
  };

  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX } }],
    { useNativeDriver: true }
  );

  const onHandlerStateChange = (event: any) => {
    if (event.nativeEvent.state === State.END) {
      const { translationX, velocityX } = event.nativeEvent;

      // スワイプの距離と速度を考慮して判定
      const shouldOpen = translationX < -50 || velocityX < -500;
      const targetValue = shouldOpen ? -80 : 0;

      isSwipedRef.current = shouldOpen;

    Animated.timing(translateX, {
      toValue: targetValue,
      duration: 250,
      useNativeDriver: true,
    }).start();
    }
  };

  const closeSwipe = () => {
    if (isSwipedRef.current) {
    isSwipedRef.current = false;
    Animated.timing(translateX, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
    }
  };

  const handleTaskPress = () => {
    if (isSwipedRef.current) {
      closeSwipe();
    }
  };

  return (
    <View style={styles.container}>
      {/* 削除ボタンの背景 */}
      <View style={styles.deleteBackground}>
        <TouchableOpacity style={styles.deleteAction} onPress={handleDelete}>
          <Ionicons name="trash-outline" size={24} color="white" />
          <Text style={styles.deleteText}>削除</Text>
        </TouchableOpacity>
      </View>

      {/* メインコンテンツ */}
      <PanGestureHandler
        onGestureEvent={onGestureEvent}
        onHandlerStateChange={onHandlerStateChange}
        activeOffsetX={[-10, 10]}
        failOffsetY={[-5, 5]}
      >
        <Animated.View
          style={[
            styles.taskContainer,
            {
              backgroundColor: task.isCompleted
                ? isDark
                  ? "#1f2937"
                  : "#f9fafb"
                : isDark
                ? Colors.dark.background
                : Colors.light.background,
              transform: [{ translateX }],
            },
          ]}
        >
          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => onToggleComplete(task.taskId)}
          >
            <Ionicons
              name={task.isCompleted ? "checkmark-circle" : "ellipse-outline"}
              size={24}
              color={
                task.isCompleted
                  ? "#3b82f6"
                  : isDark
                  ? Colors.dark.icon
                  : Colors.light.icon
              }
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.contentContainer}
            onPress={handleTaskPress}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.taskText,
                {
                  color: task.isCompleted
                    ? isDark
                      ? "#6b7280"
                      : "#6b7280"
                    : isDark
                    ? Colors.dark.text
                    : Colors.light.text,
                  textDecorationLine: task.isCompleted
                    ? "line-through"
                    : "none",
                  opacity: task.isCompleted ? 0.7 : 1,
                },
              ]}
            >
              {task.taskText}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    minHeight: 56,
  },
  deleteBackground: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    width: 80,
    backgroundColor: "#ef4444",
    justifyContent: "center",
    alignItems: "center",
  },
  deleteAction: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
  },
  deleteText: {
    color: "white",
    fontSize: 12,
    marginTop: 4,
    fontWeight: "500",
  },
  taskContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e5e5",
    minHeight: 56,
  },
  checkboxContainer: {
    marginRight: 12,
    padding: 4,
  },
  contentContainer: {
    flex: 1,
  },
  taskText: {
    fontSize: 16,
    lineHeight: 22,
  },
  deleteButton: {
    padding: 8,
    marginLeft: 8,
  },
});
