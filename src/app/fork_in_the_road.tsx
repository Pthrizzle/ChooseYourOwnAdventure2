import { StyleSheet, Text, View } from 'react-native';
import { Link } from "expo-router";
export default function CafeteriaScreen() {
  return (
    <View style={styles.container}>
        <Text style={ styles.text }> You find a fork in the road, will you go left or right?
        </Text>
        <Link href = "/left" style = { styles.button } > Left </Link>
        <Link href = "/right" style = { styles.button } > Right </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    padding: 20,
    verticalAlign: 'top',

    },
    button: {
        fontSize: 20,
        textDecorationLine: 'underline',
        color: '#0000ff',
        margin: 20,
    },
});