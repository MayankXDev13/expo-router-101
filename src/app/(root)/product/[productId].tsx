import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'

const ProductIdPage = () => {
    const {productId} = useLocalSearchParams()
  return (
    <View>
      <Text>ProductIdPage {productId}</Text>
    </View>
  )
}

export default ProductIdPage

const styles = StyleSheet.create({})