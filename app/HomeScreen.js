import { View, Text, Button, StyleSheet, Image, Pressable, SafeAreaView, TextInput } from 'react-native';
import { BackHandler, Alert } from 'react-native';
import { styles } from '@/app/(tabs)';
//import * as React from 'react';
import { useEffect } from 'react';
import { Link, router } from 'expo-router';



export default function HomeScreen() {

  useEffect(() => {
  const backAction = () => {
    Alert.alert(
      'Exit App',
      'Are you sure you want to exit?',
      [
        {
          text: 'Cancel',
          onPress: () => null,
          style: 'cancel',
        },
        {
          text: 'Exit',
          onPress: () => BackHandler.exitApp(),
          style: 'destructive',
        },
      ],
      { cancelable: false }
    );
    return true; // This prevents default back behavior
  };

  const backHandler = BackHandler.addEventListener(
    'hardwareBackPress',
    backAction
  );

  return () => backHandler.remove();
}, []);

  return (
  
    <View style={styles.mainview}>

    <View style={styles.topbox} />
   
    <View style={styles.bottombox}/>

    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
    <Image source={require('../assets/images/jobuniva.png')} style={styles.logoimg}/>
    

   {/* <Greet n="Right Person Everywhere For The Right Job"/> */}
   <Text style={styles.zarin}>What Are You Looking For?</Text>

   

   <View style={{flexDirection: 'row'}}>
   <Pressable 
        onPress={() => router.push('/LoginScreen')}
        style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}
      >
      
      <Text style={styles.search}>Search</Text>

    </Pressable>

     <Pressable 
        onPress={() => router.push('/JobIn')}
        style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}
      >
   
     <Text style={styles.job}>Job In</Text>

    </Pressable>
   </View>
   </View>


  </View>


  );

  //----------------------------------------------------------

}