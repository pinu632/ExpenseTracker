import React, { useEffect, useState } from "react";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator, StackNavigationProp } from "@react-navigation/stack";

import { Provider, useDispatch } from "react-redux";
import { store } from "./Redux/store";
import AsyncStorage from "@react-native-async-storage/async-storage";

import HomePage from "../Pages/FlatListPage";
import AddExpenseScreen from "../Pages/AddExpense";
import SignInPage from "../Pages/Auth/signinPage";
import SignUpScreen from "../Pages/SignUp";
import ExpenseIntroScreen from "../Pages/UnauthScreen";

import { CreateTable } from "./database/Schema";
import { testDB } from "./database/expenseQueires";
import { setCurrentUser } from "./Redux/slices/UserSlice";
import ExpenseDetailsScreen from "../Pages/showExpense";

export type RootStackParamList = {
  Home: undefined;

  AddExpense: undefined;

  Expense: { id: number }; // 👈 expects id

  Intro: undefined;

  SignIn: undefined;

  SignUp: undefined;
};

// Create the Stack Navigator
const Stack = createStackNavigator<RootStackParamList>();

export type NavigationProp = StackNavigationProp<RootStackParamList>
// Root Navigator (inside Provider)
const RootNavigator = () => {
  const [isSignedIn, setIsSignedIn] = useState<boolean | null>(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const checkSignInStatus = async () => {
      try {
        const userToken = await AsyncStorage.getItem("userToken");
        if (userToken) {
          const user = JSON.parse(userToken);
          dispatch(setCurrentUser(user));
          setIsSignedIn(true);
        } else {
          setIsSignedIn(false);
        }
      } catch (error) {
        console.error("Error checking sign-in status:", error);
        setIsSignedIn(false);
      }
    };
    checkSignInStatus();
  }, [dispatch]);

  useEffect(() => {
    CreateTable();
    testDB();
  }, []);

  // Show a loading screen while AsyncStorage is checked
  if (isSignedIn === null) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isSignedIn ? (
        <>
          <Stack.Screen name="Home" component={HomePage} />
          <Stack.Screen name="AddExpense" component={AddExpenseScreen} />
          <Stack.Screen name="Expense" component={ExpenseDetailsScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Intro" component={ExpenseIntroScreen} />
          <Stack.Screen name="SignIn" component={SignInPage} />
          <Stack.Screen name="SignUp" component={SignUpScreen} />
        </>
      )}
    </Stack.Navigator>
  );
};

// Main App component
export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </Provider>
  );
}

// Styles
const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f4f8",
  },
});
