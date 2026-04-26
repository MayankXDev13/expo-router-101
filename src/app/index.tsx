import { Link } from "expo-router";
import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
      <Link href={"/about"}>Go to About</Link>
      <Link href={"/details"}>Go to Details</Link>
      <Link href={"/overview"}>Go to Overview</Link>
      <Link href={"/overview/user"}>Go to Overview/User</Link>
      <Link href={"/user/1234"}>Go userId Page</Link>
      <Link href={"/product/0909090"}> Go Product Id Page</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
