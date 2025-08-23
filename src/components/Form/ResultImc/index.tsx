import React from "react";
import {View, Text, TouchableOpacity, Share, Image} from "react-native"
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

function VerificaImc() {
  const Imc = props.resultImc ? parseFloat(props.resultImc) : null;

  if (Imc != null) {
    if (Imc < 18.5) {
      return (
        <Image
          source={require("../../../../assets/abaixo_do_peso.png")}
          style={{ width: "42%", height: "100%", flex: 1, }}
        />
      );
    } else if (Imc >= 18.5 && Imc <= 24.9) {
      return (
        <Image
          source={require("../../../../assets/peso_normal.png")}
          style={{ width: "42%", height: "100%", flex: 1, }}
        />
      );
    } else if (Imc >= 25.0 && Imc <= 29.9) {
      return (
        <Image
          source={require("../../../../assets/sobrepeso.png")}
          style={{ width: "45%", height: "100%", flex: 1,  }}
        />
      );
    } else {
      return (
        <Image
          source={require("../../../../assets/obesidade.png")}
          style={{ width: "33%", height: "100%", flex: 1, }}
        />
      );
    }
  }

  return null;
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
            <VerificaImc/> 
        </View>
    );
}