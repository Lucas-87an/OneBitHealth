import {
    View, 
    Text,
    Image
} from "react-native"
import styles from "./style";

export default function Explication(){
    return (
        <View style={styles.container}>
            <View style={styles.boxTitleImc}>
                <Text>O QUE É IMC?</Text>
            </View>
            <View style={styles.boxExplication}>
                <Text style={styles.textDestacado}>IMC <Text style={styles.textoSemDestaque}>É a sigla para índice de massa corporal, um valor obtido por um cálculo com base
                    no peso e na altura de uma pessoa e é utilizado para estimar seu estado nutricional.</Text></Text>
            </View>
            <View style={styles.boxImage}>
                <Image
                source={require("../../../assets/ilustracao_imc.png")}
                style={styles.image}
                />
            </View>
        </View>
    );
}