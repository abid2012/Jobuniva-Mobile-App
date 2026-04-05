import { Image, StyleSheet, Platform, View, Text, Button, Pressable } from 'react-native';
import { styles } from '@/app/(tabs)';
import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';
import { useEffect } from 'react';
import { Link, router } from 'expo-router';


export default function LoadingScreen() {


  const navigation = useNavigation();

  useEffect(()=>{
    const timeout = setTimeout(navigateToHome, 2000);
    return () => clearTimeout(timeout)
  },[])

  const navigateToHome = ()=>{
      router.push('/HomeScreen')
  }

  return (

   <Pressable 
        onPress={() => router.push('/HomeScreen')}
        style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}
      >
       <View style={styles.mainview}>

       <View style={styles.topbox} />

      <View style={styles.bottombox}/>

      <View style={{flex:1,justifyContent: 'center',alignItems: 'center',}}>
        <Image source={require('../assets/images/logo.png')} style={styles.logoimg}/>
        <Image source={require('../assets/images/loading.gif')} style={{height:30, width:30,}}/>
      </View>

      {/* <Greet n="Zarin Zaman" /> */}

      </View>
    </Pressable>
  );
}