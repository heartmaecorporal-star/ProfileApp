import React from "react";
import { ScrollView, View, Text, Image, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // updated safe area

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        
        {/* Profile Image */}
        <Image
        source={require("./assets/profile.jpg")}
        style={styles.profileImage}
          />
       <Text style={styles.name}>Heart Mae Corporal</Text> // style via prop
        {/* Bio */}
        <Text style={styles.bio}>
          Friendly.
        </Text>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.sectionText}>
            Never stop learning, because life never stops teaching us.
          </Text>
        </View>

        {/* Interests Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Interests</Text>
          <Text style={styles.sectionText}>• Reading Wattpad Books</Text>
          <Text style={styles.sectionText}>• Watching Kdrama</Text>
          <Text style={styles.sectionText}>• Exploring New Technologies</Text>
        </View>

        {/* Courses Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Courses</Text>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>React Native Development</Text>
            <Text style={styles.cardText}>
              Mobile app development with TypeScript.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Data Science Fundamentals</Text>
            <Text style={styles.cardText}>
              Introduction to data analysis and visualization.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Cybersecurity Basics</Text>
            <Text style={styles.cardText}>
              Understanding security principles and safe practices.
            </Text>
          </View>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  container: {
    padding: 20,
    alignItems: "center",
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 5,
  },
  bio: {
    fontSize: 12,
    textAlign: "center",
    marginBottom: 20,
    color: "black",
  },
  section: {
    width: "100%",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  sectionText: {
    fontSize: 14,
    marginBottom: 5,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3, // shadow for Android
  },
  cardTitle: {
    fontWeight: "bold",
    marginBottom: 5,
  },
  cardText: {
    fontSize: 13,
    color: "gray",
  },
});