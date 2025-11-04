import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { moodAPI } from "../services/api";

const MOOD_OPTIONS = [
  { label: "Happy", value: "happy", emoji: "😊" },
  { label: "Sad", value: "sad", emoji: "😢" },
  { label: "Anxious", value: "anxious", emoji: "😰" },
  { label: "Calm", value: "calm", emoji: "😌" },
  { label: "Angry", value: "angry", emoji: "😠" },
  { label: "Neutral", value: "neutral", emoji: "😐" },
];

const MoodTrackingScreen = () => {
  const [moods, setMoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMoods();
  }, []);

  const fetchMoods = async () => {
    try {
      const response = await moodAPI.getMoods();
      // Handle paginated response or direct array
      const moodsData = response.data.results || response.data || [];
      setMoods(moodsData);
    } catch (error) {
      console.error("Error fetching moods:", error);
      Alert.alert("Error", "Failed to fetch moods");
      setMoods([]);
    } finally {
      setLoading(false);
    }
  };

  const addMood = async (moodValue) => {
    try {
      await moodAPI.createMood({ mood: moodValue });
      Alert.alert("Success", "Mood logged successfully!");
      fetchMoods(); // Refresh the list after success alert
    } catch (error) {
      Alert.alert("Error", "Failed to log mood");
    }
  };

  const renderMoodItem = ({ item }) => (
    <View style={styles.moodItem}>
      <Text style={styles.moodEmoji}>
        {MOOD_OPTIONS.find((m) => m.value === item.mood)?.emoji}
      </Text>
      <View style={styles.moodDetails}>
        <Text style={styles.moodLabel}>
          {MOOD_OPTIONS.find((m) => m.value === item.mood)?.label}
        </Text>
        <Text style={styles.moodDate}>
          {new Date(item.date).toLocaleDateString()}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>How are you feeling today?</Text>

      <View style={styles.moodOptions}>
        {MOOD_OPTIONS.map((mood) => (
          <TouchableOpacity
            key={mood.value}
            style={styles.moodButton}
            onPress={() => addMood(mood.value)}
          >
            <Text style={styles.moodEmoji}>{mood.emoji}</Text>
            <Text style={styles.moodButtonText}>{mood.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.subtitle}>Recent Moods</Text>

      {loading ? (
        <Text style={styles.loadingText}>Loading...</Text>
      ) : moods && moods.length > 0 ? (
        <FlatList
          data={moods.slice(0, 10)} // Show last 10 entries
          renderItem={renderMoodItem}
          keyExtractor={(item) => item.id.toString()}
          style={styles.moodList}
        />
      ) : (
        <Text style={styles.loadingText}>No moods logged yet.</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4A90E2",
    textAlign: "center",
    marginBottom: 20,
  },
  moodOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  moodButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
    width: "30%",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  moodEmoji: {
    fontSize: 30,
    marginBottom: 5,
  },
  moodButtonText: {
    fontSize: 12,
    color: "#4A90E2",
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4A90E2",
    marginBottom: 15,
  },
  moodList: {
    flex: 1,
  },
  moodItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  moodDetails: {
    marginLeft: 15,
    flex: 1,
  },
  moodLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4A90E2",
  },
  moodDate: {
    fontSize: 14,
    color: "#7B7B7B",
  },
  loadingText: {
    textAlign: "center",
    fontSize: 16,
    color: "#7B7B7B",
  },
});

export default MoodTrackingScreen;
