import React from "react";
import { View, Text, StyleSheet, Image, ImageBackground } from "react-native";

export default function App() {
  return (
    <ImageBackground
      source={require("./assets/bg.jpg")}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.headerRow}>
        <Image source={require("./assets/IMG_4004.JPG")} style={styles.profilePic} />
        <View style={styles.headerContainer}>
          <Text style={styles.header}>Trisha M. Carias</Text>
          <Text style={styles.subHeader}>Student Profile | Computer Science</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.columns}>
        <View style={styles.leftColumn}>
          <View style={styles.card}>
            <Text style={styles.label}>About Me:</Text>
            <Text style={styles.info}>
              A third year computer science student that is passionate about technology and
              app development. Currently enjoys learning how software works behind
              the scenes and exploring programming, solving problems, and improving
              my skills.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Skills:</Text>
            <Text style={styles.info}>UI/UX Design, Software Development, Basic Networking</Text>
          </View>
        </View>

        <View style={styles.rightColumn}>
          <View style={styles.card}>
            <Text style={styles.label}>Age:</Text>
            <Text style={styles.info}>21</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Course/Year/Section:</Text>
            <Text style={styles.info}>BSCS 3-3</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Achievements:</Text>
            <Text style={styles.info}>Alive third year student</Text>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 50,
    alignItems: "center",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
    marginTop: 50,
  },
  profilePic: {
    width: 120,
    height: 120,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: "#FAF0E6",
    marginRight: 15,
  },
  headerContainer: {
    justifyContent: "center",
  },
  header: {
    fontSize: 32,
    color: "#3C2F35",
    fontWeight: "700",
  },
  subHeader: {
    fontSize: 14,
    color: "#4A3B47",
    marginTop: 4,
  },

  divider: {
    width: "90%",
    height: 1.5,
    backgroundColor: "#FFEBCD",
    opacity: 0.4,
    marginBottom: 15,
  },

  columns: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  leftColumn: {
    flex: 1,
    marginRight: 12,
  },
  rightColumn: {
    flex: 1,
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.6)",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, .5)",
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#3C2F35",
    marginBottom: 4,
  },
  info: {
    fontSize: 14,
    color: "#3C2F35",
  },
});
