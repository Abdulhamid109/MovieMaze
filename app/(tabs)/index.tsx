import { StyleSheet, Text, View ,Image, ImageBackground} from 'react-native'
import React from 'react'
import { images } from '@/constants/images'
import { icons } from '@/constants/icons'

const index = () => {
  return (
    <View
    style={styles.mainContainer}>
      <View style={styles.topContainer}>
        <ImageBackground
        source={images.bg}
        >
          <Image
          source={icons.logo}
          />
        </ImageBackground>
      </View>
      <Text>Welcome to the app</Text>
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  mainContainer:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
  },
  topContainer:{
    flex:1/2,
    justifyContent:"flex-start",
    alignItems:"center",
  }
})