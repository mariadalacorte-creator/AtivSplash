import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import {StyleSheet} from "react-native";

import LottieView from 'lottie-react-native';
import { router } from 'expo-router';

export default function App() {
  return (
    <View style={styles.container}>
      <LottieView
        source={require("../assets/Splash.json")}
        style={{ width: "100%", height: "100%" }}
        autoPlay
        loop={false}
        onAnimationFinish={() => router.navigate('login')}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f1f1',
    alignItems: 'center',
    justifyContent: 'center',
  },

  card: {
    width: 300,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    elevation: 5,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  logoImage: {
    width: 180,
    height: 60,
    resizeMode: "contain",
  },
  label: {
    marginTop: 10,
    fontSize: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginTop: 5,
  },
  links: {
    alignItems: "flex-end",
    marginTop: 10,
  },
  link: {
    color: "purple",
    marginTop: 5,
  },
  button: {
    backgroundColor: "#3F51B5",
    padding: 12,
    borderRadius: 6,
    marginTop: 20,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});