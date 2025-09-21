import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchUsers } from "../database/UserQuery";

/**
 * Sign-in controller
 * @param {string} email 
 * @param {string} password 
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const signInController = async (email:string, password:string) => {
  try {
    if (!email || !password) {
      return { success: false, message: "Email and password are required" };
    }

    // Fetch user with matching email and password
    const users:any = await fetchUsers({ email, password });

    if (users.length === 0) {
      return { success: false, message: "Invalid email or password" };
    }

    const user = users[0];

    // Store user session in AsyncStorage
    await AsyncStorage.setItem(
      "userToken",
      JSON.stringify({
        id: user.id,
        name: user.name,
        email: user.email,
      })
    );

    return { success: true, message: "Login successful" };
  } catch (error) {
    console.log("Sign-in error:", error);
    return { success: false, message: "Something went wrong" };
  }
};
