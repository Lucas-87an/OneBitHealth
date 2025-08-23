import React from "react";
import { SafeAreaView, View, StyleSheet } from "react-native";
import Title from "../Title";
import Form from "../Form";

export default function Main(){
    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>
                <Title/>
                <Form/>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: "#e0e5e5",
    },
    container: {
        flex: 1,
        padding: 20,
    }
});
