import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://i.pravatar.cc/200",
        }}
        style={styles.image}
      />

      <Text style={styles.name}>Jemila</Text>
      <Text style={styles.role}>React Native Developer</Text>

      <View style={styles.card}>
        <Text>Email : jemila@gmail.com</Text>
        <Text>Location : Tamil Nadu</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 50,
    backgroundColor: "#FFF8E1",
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  name: {
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 15,
  },
  role: {
    fontSize: 18,
    color: "gray",
  },
  card: {
    backgroundColor: "#fff",
    width: "90%",
    padding: 20,
    marginTop: 25,
    borderRadius: 15,
    elevation: 5,
  },
});
