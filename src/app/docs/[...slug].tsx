import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'

const DocsSlugPage = () => {
    const {slug} = useLocalSearchParams()
    const routes = slug.join(",")
  return (
    <View>
      <Text>DocsSlugPage {routes}</Text>
    </View>
  )
}

export default DocsSlugPage

const styles = StyleSheet.create({})