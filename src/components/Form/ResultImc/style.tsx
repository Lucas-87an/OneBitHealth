import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    resultImc: {
        flex: 1,
        marginTop: 15,
        paddingTop: 60,
        borderRadius: 50,
        alignItems: "center",
        width: "100%",
    },
    numberImc: {
        fontSize: 48,
        color: "#ff0043",
        fontWeight: "bold"
    },
    information: {
        fontSize: 18,
        color: "#ff0043",
        fontWeight: "bold"
    },
    boxShareButton: {
        width: "100%",
        alignItems: "center",
        marginBottom: 10
    },
    shared: {
        backgroundColor: "#1877f2",
        borderRadius: 50,
        padding: 12
    },
    sharedText: {
        color: "#ffffff",
        fontSize: 15,
        fontWeight: "bold"
    }
});

export default styles