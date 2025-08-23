import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    padding: 20,
    marginTop: 50
  },
  boxTitleImc: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  boxExplication: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  textDestacado: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  textoSemDestaque: {
    fontWeight: "normal",
    color: "#555",
  },
  boxImage: {
    marginTop: 20
  },
  image: {
    width: 380,
    height: 300
  }
});


export default styles