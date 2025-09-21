
import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    justifyContent: "center",
    alignItems: "center",
    paddingTop:50,
    paddingBottom:30,
    paddingHorizontal:20
  },
  iconWrapper: {
    backgroundColor: "#E0F2FE",
    padding: 25,
    borderRadius: 50,
    marginBottom: 20,
  },
  icon: {
    width: 50,
    height: 50,
    tintColor: "#0284C7",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 10,
    color: "#111827",
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#6B7280",
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    marginBottom: 12,
    width: "100%",
  },
  cardIcon: {
    width: 30,
    height: 30,
    marginRight: 15,
    tintColor: "#0284C7",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  cardText: {
    fontSize: 13,
    color: "#6B7280",
  },
  getStartedBtn: {
    backgroundColor: "#0284C7",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    width: "100%",
    marginTop: 20,
  },
  learnMoreBtn: {
    backgroundColor: "#90daffff",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    width: "100%",
    marginTop:7
  },
  getStartedText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  learnMoreText: {
   color: "#0284C7",
    fontSize: 16,
    fontWeight: "600",
  },
});
