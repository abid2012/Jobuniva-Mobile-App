import { View, Text, Button, StyleSheet, Image, Pressable, SafeAreaView, TextInput, KeyboardAvoidingView, ScrollView } from 'react-native';
import { styles } from '@/app/(tabs)';
import { useState } from 'react';
import {
  useNavigation,
} from '@react-navigation/native';
import { Link, router } from 'expo-router';




export default function WarriorScreen() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const navigation = useNavigation();

    const validateForm = () => {
        let errors = {};
        if(!username){
          errors.username= "Username is required";
        }
        if(!password){
          errors.password= "Password is required";
        }

        setErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = () => {
      if(validateForm()){
        router.push('/EmployeeDashboard');
      }
    };
  
    return (
     <View>
  
      <View style={styles.logintopgreen}>
        <Text style={styles.jobtxt}>
        JobUniva
        </Text>
      </View>
  
      <View>
      <Text style={styles.welcometxt}>
          Login as a JUBA!
        </Text>
        <Text style={[styles.welcometxt2,{fontSize:17,}]}>
          Forgot password? <Text style={{textDecorationLine: 'underline', color: 'darkblue'}}>Call us: 01934113117 </Text>
        </Text>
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
            placeholder="Email"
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
            onChangeText={setPassword}
            value={password}
            placeholder="Password"
            placeholderTextColor={"#34a65e"}
            secureTextEntry
          />
          {
          errors.password ? <Text style={styles.errortxt}>{errors.password}</Text> : null
          }
          
        </View>
          
        <Pressable onPress={handleSubmit}>

        <View style={styles.signin}>
          
          
          <Pressable onPress={handleSubmit}>
            <Text style={styles.signintxt}>Login</Text>
          </Pressable>
          
          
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
  

     </View>
    );
  }