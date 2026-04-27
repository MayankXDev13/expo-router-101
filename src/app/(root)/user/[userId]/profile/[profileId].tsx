import { useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const ProfileIdPage = () => {
  const { profileId, userId } = useLocalSearchParams();
  return (
    <View>
      <Text>Profile Id {profileId}</Text>
      <Text>User Id {userId}</Text>
    </View>
  );
};

export default ProfileIdPage;

const styles = StyleSheet.create({});
