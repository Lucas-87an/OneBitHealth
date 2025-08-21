import React, {useState} from "react";
import {
    View, 
    Text, 
    TextInput, 
    TouchableOpacity, 
    Vibration, 
    Pressable, 
    Keyboard,
    FlatList
} from "react-native"
import ResultImc from "./ResultImc";
import styles from "./style";

export default function Form(){

type ImcList = {
    id: number,
    imc: string
}

const [height, setHeight]= useState<string | null>(null)
const [weight, setWeight]= useState<string | null>(null)
const [messageImc, setMessageImc]= useState<string>("preencha o peso e altura")
const [imc, setImc]= useState<string | null>(null)
const [textButton, setTextButton]= useState<string>("Calcular")
const [errorMessage, setErrorMessage] = useState<string | null>(null)
const [imcList, setImcList] = useState<ImcList[]>([])


function verificationImc(){
    if(imc == null) {
        Vibration.vibrate()
        setErrorMessage("campo obrigatório*")
    }
}

function validationImc(){
    if (height !== null && weight !== null) {
        let heightFormat = parseFloat(height.replace(",","."))
        let weightFormat = parseFloat(weight)
        const result = (weightFormat/(heightFormat*heightFormat)).toFixed(2)
        setImcList ((arr) => [...arr, {id:new Date().getTime(), imc: result}])
        setImc(result)
        setHeight(null)
        setWeight(null)
        setMessageImc("Seu imc é igual:")
        setTextButton("Calcular novamente")
        setErrorMessage(null)
    } else {
        verificationImc()
        setImc(null)
        setTextButton("Calcular")
        setMessageImc("Preencha o peso e altura")
    }
    
}


    return (
            <View style={styles.formContext}>
                {imc == null ? 
            <Pressable onPress={Keyboard.dismiss} style={styles.form}>   
                <Text style={styles.formLabel}>Altura</Text>
                <Text style={styles.errorMessage}>{errorMessage}</Text>
                <TextInput
                style={styles.input}
                onChangeText={setHeight}
                value={height ? String(height): ""}
                placeholder="Ex. 1.75"
                keyboardType="numeric"
                />

                <Text style={styles.formLabel}>Peso</Text>
                <Text style={styles.errorMessage}>{errorMessage}</Text>
                <TextInput
                style={styles.input}
                onChangeText={setWeight}
                value={weight ? String(weight) : ""}
                placeholder="Ex. 80.365"
                keyboardType="numeric"
                />
                <TouchableOpacity
                style={styles.buttonCalculator}
                onPress={() => {
                    validationImc()
                }}
                >
                    <Text style={styles.textButtonCalculator}>{textButton}</Text>
                </TouchableOpacity>
            </Pressable>
            : 
            <View style={styles.exibitionResultImc}>
                <ResultImc messageResultImc={messageImc} resultImc={imc}/>
                <TouchableOpacity
                style={styles.buttonCalculator}
                onPress={() => {
                    validationImc()
                }}
                >
                    <Text style={styles.textButtonCalculator}>{textButton}</Text>
                </TouchableOpacity>
            </View>
            }
            <FlatList
            style={styles.listImcs}
            data={imcList.reverse()}
            renderItem={({item}) => {
                return (
                    <Text style={styles.resultImcItem}>
                        <Text style={styles.textResultItemList}>Resultado IMC = {item.imc}</Text>
                    </Text>
                )
            }}
            keyExtractor={item => item.id.toString()}
            />
        </View>
    );
}