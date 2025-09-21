import React, { useState } from "react";
import { View, Text, TextInput, Pressable, ScrollView,Alert,ActivityIndicator } from "react-native";
import Feather from "react-native-vector-icons/Feather"; // keep this import
import { Picker } from "@react-native-picker/picker";
import { styles } from "./styles";
import { useNavigation } from "@react-navigation/native";
import SpinnerExample from "../Components/ActivityIndicator";
import { registerUser } from "../../src/database/UserQuery";


export default function SignUpScreen() {
  const navigation = useNavigation();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    securityQuestion: "",
    securityAnswer: "",
  });
  const [loading, setLoading] = useState<boolean>(false)
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });

    let error = "";

    switch (key) {
      case "name":
        if (value.trim().length < 2) error = "Name must be at least 2 characters.";
        break;

      case "email":
        if (!/\S+@\S+\.\S+/.test(value)) error = "Email is invalid.";
        break;

      case "password":
        if (
          value.length < 6 ||
          !/\d/.test(value) || // at least one number
          !/[!@#$%^&*(),.?":{}|<>]/.test(value) // at least one special char
        )
          error =
            "Password must be at least 6 characters and include 1 number and 1 special character.";
        // check confirmPassword matches password
        if (form.confirmPassword && value !== form.confirmPassword) {
          setErrors((prev) => ({ ...prev, confirmPassword: "Passwords do not match." }));
        } else {
          setErrors((prev) => ({ ...prev, confirmPassword: "" }));
        }
        break;

      case "confirmPassword":
        if (value !== form.password) error = "Passwords do not match.";
        break;

      case "securityQuestion":
        if (!value) error = "Select a security question.";
        break;

      case "securityAnswer":
        if (!value.trim()) error = "Security answer is required.";
        break;
    }

    setErrors({ ...errors, [key]: error });
  };

  const validate = () => {
    const newErrors: Partial<typeof form> = {};

    if (!form.name.trim()) newErrors.name = "Full name is required.";
    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Email is invalid.";
    }
    if (!form.password) newErrors.password = "Password is required.";
    if (!form.confirmPassword) newErrors.confirmPassword = "Confirm your password.";
    if (form.password && form.confirmPassword && form.password !== form.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match.";
    if (!form.securityQuestion) newErrors.securityQuestion = "Select a security question.";
    if (!form.securityAnswer.trim()) newErrors.securityAnswer = "Security answer is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignUp = async () => {
  try {
    if (!validate()) {
      // Show first validation error
      const firstError = Object.values(errors).find((e) => e);
      if (firstError) Alert.alert("Validation Error", firstError);
      return;
    }

    setLoading(true); // start spinner

    // Prepare user data
    const userData = {
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password, // ⚠️ hash this in production
      security_question: form.securityQuestion,
      security_answer: form.securityAnswer.trim(),
    };

    // Call SQLite registerUser function
    registerUser(userData, (message: string) => {
      setLoading(false); // stop spinner
      Alert.alert("Registration Status", message);

      if (message === "User registered successfully!") {
        // Optionally, navigate to Sign In page
        navigation.navigate("SignIn" as never);
        // Clear form
        setForm({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          securityQuestion: "",
          securityAnswer: "",
        });
      }
    });
  } catch (error) {
    setLoading(false); // stop spinner on error
    console.error("Sign Up Error:", error);
    Alert.alert("Error", "Something went wrong during sign up. Please try again.");
  }finally{
    setLoading(false)
  }
};


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Create your account</Text>
        <Text style={styles.subtitle}>
          Join us and start tracking your expenses.
        </Text>

        {/* Full Name */}
        <View style={styles.inputWrapper}>
          <Feather name="user-check" size={20} color="#777" style={styles.icon} />
          <TextInput
            placeholder="Full Name"
            style={styles.input}
            value={form.name}
            placeholderTextColor="#999"
            onChangeText={(v) => handleChange("name", v)}
          />
        </View>
        {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

        {/* Email */}
        <View style={styles.inputWrapper}>
          <Feather name="mail" size={20} color="#777" style={styles.icon} />
          <TextInput
            placeholder="Email address"
            style={styles.input}
            keyboardType="email-address"
            value={form.email}
            placeholderTextColor="#999"
            onChangeText={(v) => handleChange("email", v)}
          />
        </View>
        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

        {/* Password */}
        <View style={styles.inputWrapper}>
          <Feather name="lock" size={20} color="#777" style={styles.icon} />
          <TextInput
            placeholder="Password"
            style={styles.input}
            secureTextEntry
            value={form.password}
            placeholderTextColor="#999"
            onChangeText={(v) => handleChange("password", v)}
          />
        </View>
        {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

        {/* Confirm Password */}
        <View style={styles.inputWrapper}>
          <Feather name="lock" size={20} color="#777" style={styles.icon} />
          <TextInput
            placeholder="Confirm Password"
            style={styles.input}
            secureTextEntry
            value={form.confirmPassword}
            placeholderTextColor="#999"
            onChangeText={(v) => handleChange("confirmPassword", v)}
          />
        </View>
        {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}

        {/* Security Question Picker */}
        <View style={styles.inputWrapper}>
          <Feather name="help-circle" size={20} color="#777" style={styles.icon} />
          <Picker
            selectedValue={form.securityQuestion}
            onValueChange={(v) => handleChange("securityQuestion", v)}
            style={styles.picker}
            dropdownIconColor="#777"
          >
            <Picker.Item label="Select a security question" value="" />
            <Picker.Item label="What is your pet's name?" value="pet" />
            <Picker.Item label="What is your mother's maiden name?" value="mother" />
            <Picker.Item label="What was your first school?" value="school" />
            <Picker.Item label="What is your favorite food?" value="food" />
          </Picker>
        </View>
        {errors.securityQuestion && <Text style={styles.errorText}>{errors.securityQuestion}</Text>}

        {/* Security Answer */}
        <View style={styles.inputWrapper}>
          <Feather name="shield" size={20} color="#777" style={styles.icon} />
          <TextInput
            placeholder="Security Answer"
            style={styles.input}
            value={form.securityAnswer}
            placeholderTextColor="#999"
            onChangeText={(v) => handleChange("securityAnswer", v)}
          />
        </View>
        {errors.securityAnswer && <Text style={styles.errorText}>{errors.securityAnswer}</Text>}

        {/* Sign Up Button */}
        <Pressable
        disabled={loading}
          style={styles.button} onPress={handleSignUp}>
          <Text style={styles.buttonText}>{loading?<ActivityIndicator color={"white"}/>:"Sign Up"}</Text>
        </Pressable>

        {/* Footer */}
        <Text style={styles.footerText}>
          Already have an account?{" "}
          <Text
            onPress={() => navigation.navigate("SignIn" as never)}
            style={styles.link}
          >
            Sign In
          </Text>
        </Text>
      </View>
     
    </ScrollView>
  );
}
