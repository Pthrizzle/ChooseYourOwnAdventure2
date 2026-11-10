import { Image } from 'expo-image';
import { Link } from "expo-router";
import { StyleSheet, Text, View } from 'react-native';



export default function LockerScreen() {
  return (
    <View style={styles.container}>
     
      <Text style={styles.text}>
        You wake up in a dark forest, will you move forward ?

            </Text>

        <Link href = "/fork_in_the_road" style = { styles.button } > Plunge into the Darkness </Link>
        <Link href = "/leave" style = { styles.button } > Leave the Forest like a Chicken </Link>
    </View>
  );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 20
    },
    button: {
        fontSize: 20,
        textDecorationLine: 'underline',
        color: '#0000ff',
        margin: 20,
    },
});
