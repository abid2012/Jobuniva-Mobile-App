import {View, Text, Button, StyleSheet, Image, Pressable, SafeAreaView, TextInput } from 'react-native';
import { styles } from '@/app/(tabs)';
import * as React from 'react';
import {
  useNavigation,
} from '@react-navigation/native';
import { Link, router } from 'expo-router';


export default function WelcomeScreen(){

    const navigation = useNavigation();
  
    return(
      <View style={styles.welcomeview}>
        <Image source={require('../assets/images/welcome.png')} style={styles.logoimg}/>
  
        <View>
      <Text style={[styles.welcometxt,styles.textcenter]}>
          Welcome To JobUniva!
        </Text>
        <Text style={[styles.haveproblem]}>
          Have some problem today? Don't worry! Now, you are a part of the JobUniva Services. Let us help you.
        </Text>
      </View>
  
  
      <Pressable onPress={()=>{
         navigation.navigate("Search")
      }}>
     
      <Text style={styles.backtohome}>Back To Home</Text>
  
      </Pressable>
  
  
      </View>
    );
  }