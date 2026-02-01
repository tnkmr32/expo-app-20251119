import { AddTaskModal } from "@/components/add-task-modal";
import { TodoItem, TodoTask } from "@/components/todo-item";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useState } from "react";
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type FilterType = "all" | "pending" | "completed";

export default function TodoScreen() {
  const [tasks, setTasks] = useState<TodoTask[]>([
    {
      taskId: "1",
      taskText: "洗濯物をたたむ",
      isCompleted: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      taskId: "2",
      taskText: "資料を読む",
      isCompleted: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      taskId: "3",
      taskText: "ゴミを出す",
      isCompleted: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      taskId: "4",
      taskText: "通信講座",
      isCompleted: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      taskId: "5",
      taskText: "パンを買いに行く",
      isCompleted: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      taskId: "6",
      taskText: "課題をする",
      isCompleted: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      taskId: "7",
      taskText: "靴の汚れ",
      isCompleted: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      taskId: "8",
      taskText: "一服を拾う",
      isCompleted: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);

  const [filterType, setFilterType] = useState<FilterType>("all");
  const [showAddModal, setShowAddModal] = useState(false);

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const filteredTasks = tasks.filter((task) => {
    if (filterType === "pending") return !task.isCompleted;
    if (filterType === "completed") return task.isCompleted;
    return true;
  });

  const handleToggleComplete = useCallback((taskId: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.taskId === taskId
          ? { ...task, isCompleted: !task.isCompleted, updatedAt: new Date() }
          : task,
      ),
    );
  }, []);

  const handleDeleteTask = useCallback((taskId: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.taskId !== taskId));
  }, []);

  const handleAddTask = useCallback((taskText: string) => {
    const newTask: TodoTask = {
      taskId: Date.now().toString(),
      taskText,
      isCompleted: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  }, []);

  const renderTabButton = (type: FilterType, label: string, count?: number) => {
    const isSelected = filterType === type;
    return (
      <TouchableOpacity
        style={[
          styles.tabButton,
          {
            backgroundColor: isSelected ? "#3b82f6" : "transparent",
            borderBottomColor: isSelected ? "#3b82f6" : "transparent",
          },
        ]}
        onPress={() => setFilterType(type)}
      >
        <Text
          style={[
            styles.tabText,
            {
              color: isSelected
                ? "white"
                : isDark
                  ? Colors.dark.text
                  : "#6b7280",
              fontWeight: isSelected ? "600" : "400",
            },
          ]}
        >
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderTask = ({ item }: { item: TodoTask }) => (
    <TodoItem
      task={item}
      onToggleComplete={handleToggleComplete}
      onDelete={handleDeleteTask}
    />
  );

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: isDark
            ? Colors.dark.background
            : Colors.light.background,
        },
      ]}
    >
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={
          isDark ? Colors.dark.background : Colors.light.background
        }
      />

      {/* Header */}
      <View style={styles.header}>
        <Text
          style={[
            styles.headerTitle,
            { color: isDark ? Colors.dark.text : Colors.light.text },
          ]}
        >
          Todoアプリ
        </Text>
      </View>

      {/* Tab Navigation */}
      <View
        style={[
          styles.tabContainer,
          {
            borderBottomColor: isDark ? Colors.dark.tabIconDefault : "#e5e5e5",
          },
        ]}
      >
        {renderTabButton("all", "全て")}
        {renderTabButton("pending", "未完了のみ")}
        {renderTabButton("completed", "完了済み")}
      </View>

      {/* Task List */}
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.taskId}
        renderItem={renderTask}
        style={styles.taskList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text
              style={[
                styles.emptyText,
                {
                  color: isDark
                    ? Colors.dark.tabIconDefault
                    : Colors.light.tabIconDefault,
                },
              ]}
            >
              {filterType === "pending" && "まだ未完了のタスクはありません"}
              {filterType === "completed" && "まだ完了したタスクはありません"}
              {filterType === "all" && "タスクがありません"}
            </Text>
          </View>
        }
      />

      {/* FAB Button */}
      {/* FAB Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowAddModal(true)}
      >
        <Ionicons name="add" size={28} color="white" />
      </TouchableOpacity>

      {/* Add Task Modal */}
      <AddTaskModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddTask={handleAddTask}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  tabContainer: {
    flexDirection: "row",
    borderBottomWidth: 1,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: "center",
    borderBottomWidth: 2,
  },
  tabText: {
    fontSize: 14,
  },
  taskList: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#3b82f6",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
});
