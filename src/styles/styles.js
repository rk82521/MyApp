import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "" },
  header: { fontSize: 26, fontWeight: "700", textAlign: "center", marginBottom: 10 },
  logoText: { fontSize: 28, fontWeight: "900", color: "#22569a", textAlign: "center", marginBottom: 8 },
  label: { fontSize: 16, fontWeight: "600", marginTop: 8 },
  input: { backgroundColor: "#fff", padding: 12, borderRadius: 10, borderWidth: 1, borderColor: "#e6eef7", marginTop: 8 },
  picker: { backgroundColor: "#fff", borderRadius: 10 },
  search: { backgroundColor: "#fff", padding: 8, borderRadius: 8, marginVertical: 6 },
  searchList: { backgroundColor: "#fff", maxHeight: 160, borderRadius: 8 },
  searchRow: { padding: 10, borderBottomWidth: 1, borderBottomColor: "#eee" },
  button: { backgroundColor: "#2563eb", padding: 14, borderRadius: 10, marginTop: 12, alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  resultBox: { marginTop: 12, padding: 12, backgroundColor: "#f3f6ff", borderRadius: 8 },
  resultText: { fontSize: 20, fontWeight: "800" },
  smallText: { fontSize: 12, color: "#555555ff", marginTop: 6 },
  swapButton: { backgroundColor: "orange", padding: 8, borderRadius: 8, borderWidth: 1, borderColor: "#ddd", marginLeft: 8 },
  historyRow: { padding: 10, borderBottomWidth: 1, borderBottomColor: "#eee" },
  historyText: { fontSize: 14 },
  historySmall: { fontSize: 12, color: "#666" },
  smallButton: { padding: 10 },
  smallButtonText: { color: "#2563eb", fontWeight: "700" }
});
