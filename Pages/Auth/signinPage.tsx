import { JSX } from "react";
import { View, Text, TextInput, Pressable, Alert } from "react-native";
import { styles } from "./Styles";
import Separator from "../Components/Separator";
import { useState } from "react";import { signInController } from "../../src/Controller/user.controller";
import { useNavigation } from "@react-navigation/native";

function SignInPage(): JSX.Element {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigation = useNavigation();

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password");
      return;
    }

    const response = await signInController(email, password);

    if (response.success) {
    
      navigation.navigate("Intro" as never); // navigate to main dashboard
    } else {
      Alert.alert("Error", response.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Sign In</Text>

      <TextInput
        style={styles.input}
        placeholderTextColor={"gray"}
        placeholder="Enter Email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholderTextColor={"gray"}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Pressable style={styles.button} onPress={handleSignIn}>
        <Text style={{ textAlign: "center", color: "white", fontSize: 17 }}>
          Sign In
        </Text>
      </Pressable>

      <Text style={{ marginTop: 20, color: "black" }}>
        Don't have an account?{" "}
        <Text
          style={{ color: "blue" }}
          onPress={() => navigation.navigate("SignUp" as never)}
        >
          Sign Up
        </Text>
      </Text>
    </View>
  );
}

export default SignInPage;
