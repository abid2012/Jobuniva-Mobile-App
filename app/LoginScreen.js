import React from 'react';
import { View, Text, Button, StyleSheet, Image, Pressable, SafeAreaView, TextInput, KeyboardAvoidingView, ScrollView, Alert, ToastAndroid, ActivityIndicator } from 'react-native';
import { styles } from '@/app/(tabs)';
import { useState } from 'react';
import {
  useNavigation,
} from '@react-navigation/native';
import { Link, router } from 'expo-router';
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { signInAnonymously } from 'firebase/auth';
import { ref, set } from 'firebase/database';

const firebaseConfig2 = {
  apiKey: "AIzaSyCrLZu8ICe6j_BXXYTMObuh5Oy40ynaeTw",
  authDomain: "myfirstapp-baf6d.firebaseapp.com",
  databaseURL: "https://myfirstapp-baf6d-default-rtdb.firebaseio.com",
  projectId: "myfirstapp-baf6d",
  storageBucket: "myfirstapp-baf6d.firebasestorage.app",
  messagingSenderId: "853479299681",
  appId: "1:853479299681:web:1dfbc88fe006ea5820e820"
};

const app2 = initializeApp(firebaseConfig2);
const auth2 = getAuth(app2);
const database2 = getDatabase(app2);

// import {
//   GoogleSignin,
//   GoogleSigninButton,
//   statusCodes,
//   isErrorWithCode,
//   isSuccessResponse,
// } from '@react-native-google-signin/google-signin';






// GoogleSignin.configure({
//   webClientId: '852069626560-t9g45d5g3m207hi3bt6jbc8246o9s77u.apps.googleusercontent.com', // client ID of type WEB for your server. Required to get the `idToken` on the user object, and for offline access.
//   scopes: ['https://www.googleapis.com/auth/drive.readonly'], // what API you want to access on behalf of the user, default is email and profile
//   offlineAccess: true,
//   forceCodeForRefreshToken: true,
// });

export default function LoginScreen() {

    const [username, setUsername] = useState('');
    const [number, onChangeNumber] = useState('');
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    

    const validateForm = () => {
        let errors = {};
        if(!username){
          errors.username= "Username is required";
        }
        if(!number){
          errors.number= "Phone is required";
        }

        setErrors(errors);
        return Object.keys(errors).length === 0;
    };

   const handleSubmit = async () => {
        if (validateForm()) {
            setIsLoading(true); // Start loading
            try {
                // Sign in anonymously
                const userCredential = await signInAnonymously(auth2);
                const user = userCredential.user;
                
                // Store user data in Realtime Database
                const userRef = ref(database2, `users/${user.uid}`);
                await set(userRef, {
                    username: username,
                    phone: number,
                    createdAt: new Date().toISOString(),
                    isAnonymous: true
                });

                router.push('/SearchScreen');
                ToastAndroid.show("Guest login successful", ToastAndroid.SHORT);
            } catch (error) {
                console.error('Anonymous sign-in error:', error);
                
                let errorMessage = "Login failed";
                if (error.code === 'auth/admin-restricted-operation') {
                    errorMessage = "Anonymous login is disabled in our system";
                }
                
                ToastAndroid.show(errorMessage, ToastAndroid.LONG);
            } finally {
                setIsLoading(false); // Stop loading regardless of success/failure
            }
        }
    };
    
  
    return (
     <View>
  
      <View style={styles.logintopgreen}>
        <Text style={styles.jobtxt}>
        Welcome To JobUniva
        </Text>
      </View>
  
      <View>
      <Text style={[styles.welcometxt,{textAlign: 'center'}]}>
          Please submit your information to login
        </Text>  

        {/* <Text style={styles.welcometxt2}>
          Please Use Your Phone Number To Sign In
        </Text> */}
      </View>
  
  
      <View>
      <SafeAreaView style={{flex: 1}}>
      <KeyboardAvoidingView behavior='padding' keyboardVerticalOffset={100} style={styles.container}>

        <View style={styles.sectionStyle}>
          <Image
            source={
                require('../assets/images/user.png')
            }
            style={styles.imageStyle}
          />
          <TextInput
            style={{flex: 1,color: '#34a65e',}}
            onChangeText={setUsername}
            value={username}
            placeholder="Your Name"
            placeholderTextColor={"#34a65e"}
          />
          {
          errors.username ? <Text style={styles.errortxt}>{errors.username}</Text> : null
          }
        </View>

        

        <View style={styles.sectionStyle}>
          <Image
            source={
                require('../assets/images/phone.png')
            }
            style={styles.imageStyle}
          />
          <TextInput
            style={{flex: 1,color: '#34a65e',}}
            onChangeText={onChangeNumber}
            value={number}
            placeholder="Phone Number"
            placeholderTextColor={"#34a65e"}
            keyboardType="numeric"
          />
          {
          errors.number ? <Text style={styles.errortxt}>{errors.number}</Text> : null
          }
        </View>


        <Pressable onPress={handleSubmit}>

       <View style={styles.signin}>
                                {isLoading ? (
                                     <>
                                        <ActivityIndicator color="white" />
                                        <Text style={{ color: 'white', fontSize: 12 }}>Signing in...</Text>
                                    </>
                                ) : (
                                    <Text style={styles.signintxt}>Sign In</Text>
                                )}
       </View>
  
        </Pressable>


      </KeyboardAvoidingView>

      
      </SafeAreaView>

      

      
        
     {/* <Pressable onPress={()=>{
         navigation.navigate("Otp")
     }}>
     
    <Text style={styles.signin}>Sign In</Text>
  
    </Pressable> */}


    {/* ============================================= */}


  
      </View>
  



     {/* <View style={{justifyContent:'center',alignItems:'center'}}>
     <GoogleSigninButton
          size={GoogleSigninButton.Size.Wide}
          color={GoogleSigninButton.Color.Dark}
          onPress={async ()=>{
             try {
                  await GoogleSignin.hasPlayServices();
                  const response = await GoogleSignin.signIn();
              
                  if (isSuccessResponse(response)) {
                    // alert({ userInfo: response.data });
                    console.log("Sign-in successful "+JSON.stringify(response, null, 2));
                    navigation.navigate("OneTimeAfterLogin");
            
                  } else {
                    Alert.alert("Cancelled","Sign in cancelled");
                  }
                } catch (error) {
                  if (isErrorWithCode(error)) {
                    switch (error.code) {
                      case statusCodes.IN_PROGRESS:
                        Alert.alert("Working","Working in progress");
                        console.log(error);
                        break;
                      case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
                        Alert.alert("Google Play","Play services not availabel");
                        console.log(error)
                        break;
                      default:
                        Alert.alert("Problem","A problem has been occured. Please try again.");
                        console.log(error)
                    }
                  } else {
                    Alert.alert("Error","An error has been occured. Try again");
                    console.log(error);
                  }
                }
          }}
      />
     </View> */}

     </View>
     

     
    );
  }