import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 380,
   
    borderRadius: 16,
    padding: 24,
    
  },
  picker: {
  flex: 1,
  height: 50,
  color: "#333",
  fontSize: 16,
  paddingHorizontal: 10,
},

  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 6,
    color: "#1a1a1a",
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#6c6c6c",
    marginBottom: 20,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: "#333",
  },
  button: {
    backgroundColor: "#007bff",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#007bff",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  footerText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
    color: "#444",
  },
  link: {
    color: "#007bff",
    fontWeight: "600",
  },
    errorText: {
    color: "red",
    fontSize: 13,
    marginTop: 4,
    marginBottom: 8,
    marginLeft: 35, // aligns with input icon padding if needed
  },

  // optional: you can also slightly highlight the input border when there is an error
  inputError: {
    borderColor: "red",
    borderWidth: 1,
  },
});
