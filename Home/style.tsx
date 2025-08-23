import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCDDC9',
    paddingTop: 80
  },
  boxTitle: {
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },

  textTitle: {
    color: "#FF0043",
    fontSize: 40,
    fontWeight: "bold",
  },
  highlightedText: {
    color: "#ffffff",
    backgroundColor: "#0C52EB",
    fontSize: 22,
    fontWeight: "bold"
  },
  textNotHighlighted: {
    color: "#FF0043",
    fontSize: 22,
    fontWeight: "bold"
  },
  image: {
    width: 420,
    height: 400,
    resizeMode: "contain",
  },
  button: {
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    width: "90%",
    backgroundColor: "#ff0043",
    paddingTop: 14,
    paddingBottom: 14,
    marginLeft: 12,
    marginTop: 30
    
  },
  buttonText: { fontSize: 18, fontWeight: "bold", color:"#ffffff" },
});

export default styles