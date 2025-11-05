import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { tipsAPI } from "../services/api";

const TipsMotivationScreen = () => {
  const [tips, setTips] = useState([]);
  const [motivation, setMotivation] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTipsAndMotivation();
  }, []);

  const fetchTipsAndMotivation = async () => {
    try {
      const [tipsResponse, motivationResponse] = await Promise.all([
        tipsAPI.getTips(),
        tipsAPI.getMotivation(),
      ]);
      setTips(tipsResponse.data.tips || []);
      setMotivation(
        motivationResponse.data.motivations
          ? motivationResponse.data.motivations[0]
          : ""
      );
    } catch (error) {
      Alert.alert("Error", "Failed to fetch tips and motivation");
    } finally {
      setLoading(false);
    }
  };

  const refreshContent = () => {
    setLoading(true);
    fetchTipsAndMotivation();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Daily Tips & Motivation</Text>
        <Text style={styles.subtitle}>
          Tools to support your mental well-being
        </Text>
      </View>

      <View style={styles.content}>
        <TouchableOpacity style={styles.refreshButton} onPress={refreshContent}>
          <Text style={styles.refreshButtonText}>🔄 Refresh</Text>
        </TouchableOpacity>

        {loading ? (
          <Text style={styles.loadingText}>Loading...</Text>
        ) : (
          <>
            {/* Motivation Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>💪 Daily Motivation</Text>
              <View style={styles.motivationCard}>
                <Text style={styles.motivationText}>{motivation}</Text>
              </View>
            </View>

            {/* Tips Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>💡 Stress Management Tips</Text>
              {tips.map((tip, index) => (
                <View key={index} style={styles.tipCard}>
                  <Text style={styles.tipNumber}>{index + 1}.</Text>
                  <Text style={styles.tipText}>{tip}</Text>
                </View>
              ))}
            </View>

            {/* Quick Actions */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🚀 Quick Actions</Text>
              <View style={styles.actionsGrid}>
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionEmoji}>🧘</Text>
                  <Text style={styles.actionText}>Breathe</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionEmoji}>📝</Text>
                  <Text style={styles.actionText}>Journal</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionEmoji}>🎵</Text>
                  <Text style={styles.actionText}>Music</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionEmoji}>🚶</Text>
                  <Text style={styles.actionText}>Walk</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  header: {
    padding: 20,
    backgroundColor: "#4A90E2",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#E8F4FD",
    textAlign: "center",
  },
  content: {
    padding: 20,
  },
  refreshButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignSelf: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  refreshButtonText: {
    color: "#4A90E2",
    fontWeight: "bold",
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#4A90E2",
    marginBottom: 15,
  },
  motivationCard: {
    backgroundColor: "#E8F4FD",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  motivationText: {
    fontSize: 18,
    color: "#4A90E2",
    lineHeight: 28,
    fontStyle: "italic",
    textAlign: "center",
  },
  tipCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    flexDirection: "row",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  tipNumber: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4A90E2",
    marginRight: 10,
    minWidth: 25,
  },
  tipText: {
    fontSize: 16,
    color: "#333333",
    flex: 1,
    lineHeight: 24,
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  actionButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    width: "48%",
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
  actionEmoji: {
    fontSize: 30,
    marginBottom: 8,
  },
  actionText: {
    fontSize: 14,
    color: "#4A90E2",
    fontWeight: "bold",
  },
  loadingText: {
    textAlign: "center",
    fontSize: 16,
    color: "#7B7B7B",
    marginTop: 50,
  },
});

export default TipsMotivationScreen;
