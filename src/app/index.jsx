import React from "react";
import { View, Text, StyleSheet ,Platform} from "react-native";

export default function index() {
  const goals = [
    "Изучить React Native",
    "Создавать красивые приложения",
    "Стать Junior Frontend Developer",
    "Работать над реальными проектами",
  ];
   console.log("homescreen render", Platform.OS);
  return (
    <View style={styles.container}>
      {/* <View style={styles.header}>
        <Text style={styles.title}>Обо мне</Text>
        <Text style={styles.subtitle}>Немного информации обо мне</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.name}>Асема</Text>

        <Text style={styles.profession}>Frontend Developer</Text>

        <Text style={styles.bio}>
          Я изучаю программирование и веб-разработку. Мне нравится создавать
          красивые и удобные сайты. Я хочу развиваться в IT и получать новые
          знания.
        </Text>
      </View> */}

      <Text style={styles.title}>Чойро даяр</Text>
      <Text>OC: {Platform.OS}</Text>
      <Text>Версия:{String(Platform.Version)}</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F0FF",
    padding: 20,
  },

  header: {
    marginTop: 50,
    marginBottom: 25,
    alignItems: "center",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#5B21B6",
  },

  subtitle: {
    fontSize: 16,
    color: "#777777",
    marginTop: 8,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },

  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222222",
  },

  profession: {
    fontSize: 18,
    color: "#7C3AED",
    marginTop: 8,
  },

  bio: {
    fontSize: 16,
    color: "#555555",
    lineHeight: 25,
    marginTop: 15,
  },

  goalsCard: {
    backgroundColor: "#DDD6FE",
    padding: 20,
    borderRadius: 15,
  },

  goalsTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#4C1D95",
    marginBottom: 15,
  },

  goal: {
    fontSize: 16,
    color: "#333333",
    marginBottom: 12,
  },

  footer: {
    textAlign: "center",
    color: "#777777",
    marginTop: 30,
    marginBottom: 30,
  },
});
