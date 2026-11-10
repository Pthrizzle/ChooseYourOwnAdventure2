
import { Image } from 'expo-image';
import { Link } from "expo-router";

import { StyleSheet, View, Text } from "react-native";



export default function Index() {
  return (
    <View style={styles.container}>
     
        <Text
        >You get eaten by wolves, all alone in the cold

        { "\n\n" }
        DINNER ENDING
        </Text>
        < Link href = "entrance" style = { styles.button } > Restart </Link>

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
  image: {
    width: 320,
    height: 480,
    borderRadius: 4,
  }
});
