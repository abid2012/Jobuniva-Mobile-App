import { View, Text, Button, StyleSheet, Image, Pressable, SafeAreaView, TextInput, StatusBar, FlatList, TouchableOpacity, Keyboard, KeyboardAvoidingView, Platform, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { styles } from '@/app/(tabs)';
import {
  useNavigation,
} from '@react-navigation/native';
import { Link, router } from 'expo-router';
import React, { useState, useCallback } from 'react';
//import { firebase } from '@react-native-firebase/database';
import { initializeApp } from 'firebase/app';
import { get, ref, set, query, orderByChild, equalTo, getDatabase } from 'firebase/database';
// import { v4 as uuidv4 } from 'uuid';


// const firebaseConfig = {
//   databaseURL: "https://myfirstapp-baf6d-default-rtdb.firebaseio.com",
//   apiKey: "AIzaSyAPNBhxDyy90BiKsa9aVMwbIrLxVcth2FQ",
//   authDomain: "newapp-1fba9.firebaseapp.com",
//   projectId: "newapp-1fba9",
//   storageBucket: "newapp-1fba9.appspot.com",
//   messagingSenderId: "774080393517",
//   appId: "1:774080393517:web:4e78e5e78f90752262a3a4",
//   measurementId: "G-7X1BCCYD1X"
//   // other config values if needed
// };

// const app = initializeApp(firebaseConfig);
// const database = getDatabase(app);



export default function OneTimeAfterLogin() {

    const [username, setUsername] = useState('');
    const [number, setNumber] = useState('');
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState({});
    const navigation = useNavigation();

    const [isLoading, setIsLoading] = useState(false);
    const [isCheckingUser, setIsCheckingUser] = useState(false);


    const validateForm = () =>{
      let errors = {}

      if(!username){
        errors.username= "Name is required";
      }

      if(!number || number.length!=11){
        errors.number= "Valid phone is required";
        
      }

      if(!email){
        errors.email= "Email is required";
      }

      setErrors(errors);
      return Object.keys(errors).length === 0;
  
    }


    const generateUserId = () => {
      // Current timestamp in base 36 (shorter representation)
      const timestampPart = Date.now().toString(36);
      
      // Random string part (5 characters)
      const randomPart = Math.random().toString(36).substring(2, 7);
      
      // Combine both parts
      return `${timestampPart}-${randomPart}`;
    };

    const handleSubmit = async () => {
      if (!validateForm()) return;
  
      setIsLoading(true);
      setIsCheckingUser(true);
  
      try {
        // 1. Check if email already exists
        const usersRef = ref(database, 'users');
        const emailQuery = query(usersRef, orderByChild('email'), equalTo(email));
        const snapshot = await get(emailQuery);
        
        setIsCheckingUser(false);
  
        if (snapshot.exists()) {
          // User already exists - navigate directly
          Alert.alert("Welcome back!", "You're already registered");
          navigation.navigate("Search");
          return;
        }
  
        // 2. Create new user if email doesn't exist
        setIsLoading(true);
        const userId = generateUserId();
        await set(ref(database, `users/${userId}`), {
          username,
          phone: number,
          email,
          createdAt: new Date().toISOString()
        });
  
        Alert.alert("Registration Successful", "Thanks for signing up!");
        navigation.navigate("Search");
  
      } catch (error) {
        console.error("Registration error:", error);
        Alert.alert("Error", "Registration failed. Please try again.");
      } finally {
        setIsLoading(false);
        setIsCheckingUser(false);
      }
    };
   
  
    return (
      <ScrollView>

      <View>
      <Text style={{fontSize: 18, fontWeight: "bold", marginLeft: 20, marginTop: 50, marginBottom: 10,}}>
          Submit Your Information
        </Text>
      </View>


 
  <View>
      <View style={{flex: 1}}>

        <View style={styles.sectionStylejobin}>
          <Image
            source={
                require('../assets/images/user.png')
            }
            style={styles.imageStyle}
          />
          <TextInput
            style={{flex: 1,color: '#34a65e',}}
              placeholder="Full Name"
              placeholderTextColor={"#34a65e"}
              value={username}
              onChangeText={setUsername}
          />
          {
          errors.username ? <Text style={styles.errortxt}>{errors.username}</Text> : null
          }
        </View>
        

        <View style={styles.sectionStylejobin}>
          <Image
            source={
                require('../assets/images/mail.png')
            }
            style={styles.imageStyle}
          />
          <TextInput
            style={{flex: 1,color: '#34a65e',}}
            placeholder="Email Address"
            placeholderTextColor={"#34a65e"}
            value={email}
            onChangeText={setEmail}
          />
          {
          errors.email ? <Text style={styles.errortxt}>{errors.email}</Text> : null
          }
        </View>

        <View style={styles.sectionStylejobin}>
          <Image
            source={
                require('../assets/images/phone.png')
            }
            style={styles.imageStyle}
          />
          <TextInput
            style={{flex: 1,color: '#34a65e',}}
            value={number}
            onChangeText={setNumber}
            placeholder="Phone Number"
            placeholderTextColor={"#34a65e"}
            keyboardType="numeric"
          />
          {
          errors.number ? <Text style={styles.errortxt}>{errors.number}</Text> : null
          }
        </View>
     

          <View style={styles.registerbtn}>

          <Pressable onPress={handleSubmit}>
          
        <View style={[styles.sectionStylebtn2]}>
          
        <Pressable onPress={
          handleSubmit
        }>
            <Text style={{color:'white',textAlign:'center', fontSize: 12,}}>Submit</Text>
        </Pressable>
        </View>

        </Pressable>



          </View>
          
      

      
      </View>
      

    </View>


    {/* making the bottom last gap for scrolling */}
    <View>
      <Text style={{marginTop: 40,}}></Text>
    </View>


  
  
  </ScrollView>
    );
  }