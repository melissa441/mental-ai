import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../contexts/AuthContext";

const HomeScreen = () => {
  const navigation = useNavigation();
  const { logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
  };

  const navigateToScreen = (screenName) => {
    navigation.navigate(screenName);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Welcome to Your Mental Health Companion
        </Text>
        <Text style={styles.subtitle}>
          Take care of your mental well-being with our supportive tools
        </Text>
      </View>

      <View style={styles.features}>
        <TouchableOpacity
          style={styles.featureCard}
          onPress={() => navigateToScreen("MoodTracking")}
        >
          <Text style={styles.featureTitle}>Track Your Mood</Text>
          <Text style={styles.featureDescription}>
            Log your daily moods and see patterns over time
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.featureCard}
          onPress={() => navigateToScreen("Journal")}
        >
          <Text style={styles.featureTitle}>Journal Your Thoughts</Text>
          <Text style={styles.featureDescription}>
            Express yourself safely and privately
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.featureCard}
          onPress={() => navigateToScreen("Chat")}
        >
          <Text style={styles.featureTitle}>Chat with AI</Text>
          <Text style={styles.featureDescription}>
            Get empathetic support and guidance anytime
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.featureCard}
          onPress={() => navigateToScreen("Analytics")}
        >
          <Text style={styles.featureTitle}>View Analytics</Text>
          <Text style={styles.featureDescription}>
            Understand your mental health trends
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.featureCard}
          onPress={() => navigateToScreen("Tips")}
        >
          <Text style={styles.featureTitle}>Daily Tips</Text>
          <Text style={styles.featureDescription}>
            Receive personalized stress management tips
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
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
  features: {
    padding: 20,
  },
  featureCard: {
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
  featureTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4A90E2",
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: "#7B7B7B",
    lineHeight: 20,
  },
  logoutButton: {
    backgroundColor: "#350fdfff",
    borderRadius: 8,
    padding: 15,
    alignItems: "center",
    margin: 20,
  },
  logoutButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default HomeScreen;
