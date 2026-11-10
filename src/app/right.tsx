
import { Image } from 'expo-image';
import { Link } from "expo-router";

import { StyleSheet, Text, View } from "react-native";



export default function Index() {
  return (
      <View style= { styles.container } >

        <Text>
         Going right, you find a quaint little cabin

      
        </Text>
 

        <Link href = "/enter_cabin" style = { styles.button } > Enter Cabin? </Link>
        <Link href = "/stay_outside" style = { styles.button } > Stay Outside? </Link>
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
