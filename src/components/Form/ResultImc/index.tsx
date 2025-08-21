import React from "react";
import {View, Text, TouchableOpacity, Share} from "react-native"
import styles from "./style";

type ResultImcProps = {
    messageResultImc: string,
    resultImc: string | null
}

export default function ResultImc(props: ResultImcProps){

const onShare = async () => {
    const result = await Share.share({
        message: `resultado do meu IMC : ${props.resultImc}`
    })
}

    return (
        <View  style={styles.resultImc}>
            <View style={styles.boxShareButton}>
                <Text style={styles.information}>{props.messageResultImc}</Text>
                <Text style={styles.numberImc}>{props.resultImc}</Text>
                <TouchableOpacity 
                style={styles.shared}
                onPress={onShare}>
                    <Text style={styles.sharedText}>Compartilhar</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}