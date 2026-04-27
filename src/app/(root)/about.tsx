import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const AboutScreen = () => {
  return (
    <View>
      <Text>AboutScreen</Text>
      <Link href={"/"}>Go to Home</Link>
    </View>
  )
}

export default AboutScreen

const styles = StyleSheet.create({})