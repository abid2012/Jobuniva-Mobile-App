import { View, Text, Button, StyleSheet, Image, Pressable, SafeAreaView, TextInput, StatusBar, FlatList, TouchableOpacity, Keyboard, KeyboardAvoidingView, Platform, ScrollView, Alert, ToastAndroid, ActivityIndicator } from 'react-native';
import { styles } from '@/app/(tabs)';
import {
  useNavigation,
} from '@react-navigation/native';
import { Link, router } from 'expo-router';
//import * as React from 'react';
import React, { useState, useCallback } from 'react';
import RadioButtonGroup, { RadioButtonItem } from "expo-radio-button";
import bcrypt from 'bcryptjs';
import 'react-native-get-random-values'; // MUST BE FIRST IMPORT
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { ref, set } from 'firebase/database';


const firebaseConfig1 = {
  apiKey: "AIzaSyCrLZu8ICe6j_BXXYTMObuh5Oy40ynaeTw",
  authDomain: "myfirstapp-baf6d.firebaseapp.com",
  databaseURL: "https://myfirstapp-baf6d-default-rtdb.firebaseio.com",
  projectId: "myfirstapp-baf6d",
  storageBucket: "myfirstapp-baf6d.firebasestorage.app",
  messagingSenderId: "853479299681",
  appId: "1:853479299681:web:1dfbc88fe006ea5820e820"
};

const app1 = initializeApp(firebaseConfig1);
const auth1 = getAuth(app1);
const database1 = getDatabase(app1);


export default function JobIn() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [number, setNumber] = useState('');
    const [email, setEmail] = useState('');
    const [day, setDay] = useState('');
    const [month, setMonth] = useState('');
    const [year, setYear] = useState('');
    const [nid, setNid] = useState('');
    const [location, setLocation] = useState('');
    const [yoe, setYoe] = useState('');
    const [edu, setEdu] = useState('');
    const [errors,setErrors] = useState({});
    const [occupation,setOccupation] = useState('');
    const navigation = useNavigation();
    // const [date, setDate] = useState(dayjs());
    const [isLoading, setIsLoading] = useState(false);



    const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [items, setItems] = useState([
    {label: 'Plumber', value: 'Plumber'},
    {label: 'AC Repair', value: 'AC Repair'},
    {label: 'Doctor', value: 'Doctor'},
    {label: 'Cobbler/Muchi', value: 'Cobbler/Muchi'},
    {label: 'Hawker', value: 'Hawker'}
  ]);

    const [current, setCurrent] = useState("I agree");



    const validateForm = () =>{
      let errors = {}

      if(!username){
        errors.username= "Username is required";
      }

      if(!password){
        errors.password= "Password is required";
      }

      if(!number){
        errors.number= "Phone is required";
      }

      if(!email){
        errors.email= "Email is required";
      }

      if(!nid){
        errors.nid= "NID is required";
      }

      if(!location){
        errors.location= "Location is required";
      }

      if(!yoe){
        errors.yoe= "Required";
      }

      if(!edu){
        errors.edu= "Required";
      }

      if(!occupation){
        errors.occupation="Required";
      }

      setErrors(errors);
      return Object.keys(errors).length === 0;
  
    }

    function generateUserId() {
      return Date.now().toString(36) + Math.random().toString(36).substring(2);
    }

    const handleSubmit = async() => {

      if (isLoading) return;
      
    console.log("Submit pressed"); // Debug log
    setIsLoading(true);
  
  if (validateForm()) {
    console.log("Form validated successfully"); // Debug log
    
    try {

      const salt = await bcrypt.genSalt(10); // Generate salt (10 rounds)
      const hashedPassword = await bcrypt.hash(password, salt); // Hash password

      const userId = generateUserId();
      const usernameKey = username.replace(/\s+/g, '_');
      const newWarriorRef = ref(database1, 'warriors/' + usernameKey+userId);
      
      console.log("Attempting to write to:", newWarriorRef.toString()); // Debug log
      
      set(newWarriorRef, {
        //agentKey: agent,
        username: username,
        password: hashedPassword,
        email: email,
        phone: number,
        nid: nid,
        location: location,
        experience: yoe,
        education: edu,
        occupation: occupation,
        registrationDate: new Date().toISOString(),
        agreedToTerms: current === "I agree"
      })
      .then(() => {
        console.log("Write succeeded");
        ToastAndroid.show("Registration successful:", ToastAndroid.SHORT);
        router.push('/Agent')
        // Optional: Reset form after success
        //setAgent('');
        setUsername('');
        setPassword('');
        setEmail('');
        setNumber('');
        setLocation('');
        setYoe('');
        setEdu('');
        setOccupation('');
        setNid('');
        // ... reset other fields
      })
      .catch((error) => {
        console.error("Write failed:", error); // Debug log
        ToastAndroid.show("Registration failed. Please try again", ToastAndroid.SHORT);
      })
      .finally(() => {
        setIsLoading(false); // Stop loading in any case
      });
      
    } catch (error) {
      console.error("Exception:", error); // Debug log
      ToastAndroid.show("An unexpected error occurred", ToastAndroid.SHORT);
      setIsLoading(false);
    }
    
  } else {
    console.log("Form validation failed", errors); // Debug log
    ToastAndroid.show("Please fill all the fields correctly", ToastAndroid.SHORT);
    setIsLoading(false);
  }
}
   
  
    return (
      <ScrollView>

      <View>
      <Text style={{fontSize: 18, fontWeight: "bold", marginLeft: 20, marginTop: 10, marginBottom: 10,}}>
          Register as JUBA
        </Text>
        {/* <Text style={styles.welcometxt2}>
          Please fill up the form
        </Text> */}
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
                require('../assets/images/padlock.png')
            }
            style={styles.imageStyle}
          />
          <TextInput
            style={{flex: 1,color: '#34a65e',}}
              placeholder="Password"
              placeholderTextColor={"#34a65e"}
              secureTextEntry={true}
              value={password}
              onChangeText={setPassword}
          />
          {
          errors.password ? <Text style={styles.errortxt}>{errors.password}</Text> : null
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


        <View style={styles.sectionStylejobin}>
          <Image
            source={
                require('../assets/images/map.png')
            }
            style={styles.imageStyle}
          />
          <TextInput
            style={{flex: 1,color: '#34a65e',}}
            placeholder="Location"
            placeholderTextColor={"#34a65e"}
            value={location}
            onChangeText={setLocation}
          />
          {
          errors.location ? <Text style={styles.errortxt}>{errors.location}</Text> : null
          }
        </View>


        <View style={styles.sectionStylejobin}>
          <Image
            source={
                require('../assets/images/experience.png')
            }
            style={styles.imageStyle}
          />
          <TextInput
            style={{flex: 1,color: '#34a65e',}}
            placeholder="Years of Experience"
            placeholderTextColor={"#34a65e"}
            value={yoe}
            onChangeText={setYoe}
          />
          {
          errors.yoe ? <Text style={styles.errortxt}>{errors.yoe}</Text> : null
          }
          
        </View>


        <View style={styles.sectionStylejobin}>
          <Image
            source={
                require('../assets/images/education.png')
            }
            style={styles.imageStyle}
          />
          <TextInput
            style={{flex: 1,color: '#34a65e',}}
            placeholder="Education / Institute"
            placeholderTextColor={"#34a65e"}
            value={edu}
            onChangeText={setEdu}
          />
          {
          errors.edu ? <Text style={styles.errortxt}>{errors.edu}</Text> : null
          }
          
        </View>



      <View style={styles.sectionStylejobin}>
          <Image
            source={
                require('../assets/images/job.png')
            }
            style={styles.imageStyle}
          />
          <TextInput
            style={{flex: 1,color: '#34a65e',}}
            placeholder="Occupation / Job"
            placeholderTextColor={"#34a65e"}
            value={occupation}
            onChangeText={setOccupation}
          />
          {
          errors.occupation ? <Text style={styles.errortxt}>{errors.occupation}</Text> : null
          }
          
        </View>


        <View style={styles.sectionStylejobin}>
          <Image
            source={
                require('../assets/images/nid.png')
            }
            style={styles.imageStyle}
          />
          <TextInput
            style={{flex: 1,color: '#34a65e',}}
            placeholder="NID No."
            placeholderTextColor={"#34a65e"}
            keyboardType="numeric"
            value={nid}
            onChangeText={setNid}
          />
          {
          errors.nid ? <Text style={styles.errortxt}>{errors.nid}</Text> : null
          }
        </View>

          
        <View style={styles.radiobtn}>

        <RadioButtonGroup
        containerStyle={{ marginBottom: 10 }}
        selected={current}
        onSelected={(value) => setCurrent(value)}
        radioBackground="green"
      >
        {/* <RadioButtonItem value="test2" label="Example with string" /> */}
        <RadioButtonItem
          value="I agree"
          label={
            <Text style={{ color: "black",fontWeight: 'bold' }}>I agree to the Terms of Use & Privacy Policy</Text>
          }
        />
      </RadioButtonGroup>

        </View>

     

          <View style={styles.registerbtn}>

          <Pressable 
              onPress={handleSubmit}
              style={({ pressed }) => [
                styles.sectionStylebtn2, 
                {
                  opacity: pressed || isLoading ? 0.7 : 1,
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center'
                }
              ]}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <ActivityIndicator color="white" style={{ marginRight: 8 }} />
                  <Text style={{ color: 'white', fontSize: 12 }}>Processing...</Text>
                </>
              ) : (
                <Text style={{ color: 'white', fontSize: 12 }}>Register</Text>
              )}
          </Pressable>


        {/* <Pressable onPress={()=>{
         navigation.navigate("WarriorLogin")
        }}>
          
        <View style={[styles.sectionStylebtn2]}>
         <Pressable onPress={()=>{
           navigation.navigate("WarriorLogin")
         }}>
                <Text style={{color:'white',textAlign:'center', fontSize: 12,}}>Login</Text>
         </Pressable>
        </View>

        </Pressable> */}


          </View>
          
      

      
      </View>
      

    </View>


    {/* making the bottom last gap for scrolling */}
    
    <View>
      <Text style={{marginTop: 40,}}></Text>
      <Pressable onPress={()=>{
      router.push('/WarriorScreen');
    }}>
      <Text style={{fontWeight: 'bold', marginLeft: 20, fontSize: 16,marginBottom: 20, color: '#00934e'}}>Already registered? <Text style={{color: '#0866FF',textDecorationLine:'underline', textDecorationColor: '#0866FF'}}>Sign In</Text></Text>
      </Pressable>
    </View>



  
  
  </ScrollView>
    );
  }

