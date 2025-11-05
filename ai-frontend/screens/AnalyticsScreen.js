import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, Alert } from "react-native";
import { analyticsAPI } from "../services/api";

const AnalyticsScreen = () => {
  const [moodAnalytics, setMoodAnalytics] = useState(null);
  const [journalAnalytics, setJournalAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [moodResponse, journalResponse] = await Promise.all([
        analyticsAPI.getMoodAnalytics(),
        analyticsAPI.getJournalAnalytics(),
      ]);
      setMoodAnalytics(moodResponse.data);
      setJournalAnalytics(journalResponse.data);
    } catch (error) {
      Alert.alert("Error", "Failed to fetch analytics");
    } finally {
      setLoading(false);
    }
  };

  const renderMoodAnalytics = () => {
    if (!moodAnalytics) return null;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mood Analytics</Text>
        <View style={styles.analyticsCard}>
          <Text style={styles.analyticsTitle}>Mood Distribution</Text>
          {(moodAnalytics.mood_counts || []).map((item, index) => (
            <View key={index} style={styles.moodStat}>
              <Text style={styles.moodLabel}>
                {item.mood.charAt(0).toUpperCase() + item.mood.slice(1)}
              </Text>
              <Text style={styles.moodCount}>{item.count}</Text>
            </View>
          ))}
        </View>

        <View style={styles.analyticsCard}>
          <Text style={styles.analyticsTitle}>Recent Trends</Text>
          <Text style={styles.trendText}>
            Total mood entries: {moodAnalytics.total_entries || 0}
          </Text>
          <Text style={styles.trendText}>
            Most common mood: {moodAnalytics.most_common_mood || "N/A"}
          </Text>
        </View>
      </View>
    );
  };

  const renderJournalAnalytics = () => {
    if (!journalAnalytics) return null;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Journal Analytics</Text>
        <View style={styles.analyticsCard}>
          <Text style={styles.analyticsTitle}>Writing Activity</Text>
          <Text style={styles.statText}>
            Total entries: {journalAnalytics.total_entries || 0}
          </Text>
          <Text style={styles.statText}>
            Average length:{" "}
            {journalAnalytics.average_length
              ? Math.round(journalAnalytics.average_length)
              : 0}{" "}
            characters
          </Text>
          <Text style={styles.statText}>
            Most active day: {journalAnalytics.most_active_day || "N/A"}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Mental Health Insights</Text>
        <Text style={styles.subtitle}>
          Understand your patterns and progress
        </Text>
      </View>

      {loading ? (
        <Text style={styles.loadingText}>Loading analytics...</Text>
      ) : (
        <>
          {renderMoodAnalytics()}
          {renderJournalAnalytics()}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Insights & Recommendations</Text>
            <View style={styles.insightsCard}>
              <Text style={styles.insightText}>
                💡 Regular mood tracking helps identify patterns and triggers.
              </Text>
              <Text style={styles.insightText}>
                📝 Journaling can improve emotional awareness and processing.
              </Text>
              <Text style={styles.insightText}>
                🤖 AI conversations provide immediate support and coping
                strategies.
              </Text>
            </View>
          </View>
        </>
      )}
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
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#4A90E2",
    marginBottom: 15,
  },
  analyticsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  analyticsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4A90E2",
    marginBottom: 15,
  },
  moodStat: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  moodLabel: {
    fontSize: 16,
    color: "#333333",
  },
  moodCount: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4A90E2",
  },
  trendText: {
    fontSize: 16,
    color: "#333333",
    marginBottom: 8,
  },
  statText: {
    fontSize: 16,
    color: "#333333",
    marginBottom: 8,
  },
  insightsCard: {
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
  insightText: {
    fontSize: 16,
    color: "#4A90E2",
    marginBottom: 10,
    lineHeight: 24,
  },
  loadingText: {
    textAlign: "center",
    fontSize: 16,
    color: "#7B7B7B",
    marginTop: 50,
  },
});

export default AnalyticsScreen;
