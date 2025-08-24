import { View, ImageBackground, Image } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { images } from '@/constants/images'
import { icons } from '@/constants/icons'

const TabIcon = ({ focused, icon }: any) => {
    if (focused) {
        return (
            <ImageBackground
                source={images.highlight}
                style={{
                    flex: 1,
                    padding: 10,
                    justifyContent: "center",
                    alignItems: "center",
                    width: 70,
                }}
            >
                <Image source={icon} style={{ tintColor: "#151312" }} />
            </ImageBackground>
        )
    }
    else{
        return (
        <View
            style={{ width: "100%" ,flex:1,justifyContent:"center",alignItems:"center"}}
        >
            <Image
                source={icon} tintColor={"#A8B5DB"}
            />
        </View>
    )
    }
}

const _layout = () => {
    return (
        <Tabs
screenOptions={{
    tabBarShowLabel:true,
    tabBarLabelStyle:{
        color:"white"
    },
    tabBarItemStyle:{
        width:"100%",
        height:"100%",
        justifyContent:"center",
        alignItems:"center"
    },
    tabBarStyle:{
        backgroundColor:"#0f0D23",
        borderTopRightRadius:30,
        borderTopLeftRadius:30,
        paddingTop:5,
        paddingBottom:15
    }
}}
        >
            <Tabs.Screen
                name='index'
                options={{
                    title: "Home",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.home}
                        />
                    )
                }}
            />
            <Tabs.Screen
                name='profile'
                options={{
                    title: "Profile",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.person}
                        />
                    )
                }}
            />
            <Tabs.Screen
                name='saved'
                options={{
                    title: "Saved",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.save}
                        />
                    )
                }}
            />
            <Tabs.Screen
                name='search'
                options={{
                    title: "Search",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.search}
                        />
                    )
                }}
            />

        </Tabs>
    )
}

export default _layout