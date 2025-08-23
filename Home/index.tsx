import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from "@react-navigation/stack";
import {RootStackParamList} from "../global_types/types"

import styles from './style';

type HomeScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Home"
>;

type Props = {
  navigation: HomeScreenNavigationProp;
};

export default function Home({navigation}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.boxTitle}>
          <Text style={styles.textTitle}>MyHealth</Text>
      </View>
      <View style={styles.boxTitle}>
          <Text style={styles.textNotHighlighted}>VOCÊ ESTÁ NO SEU <Text style={styles.highlightedText}>PESO IDEAL?</Text></Text>
      </View>
      <Image
      source={require("../assets/balanca_imc.jpg")}
      style={styles.image}
      />
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Main")}
      >
        <Text style={styles.buttonText}>Descubra aqui</Text>
      </TouchableOpacity>
    </View>
  );
}

