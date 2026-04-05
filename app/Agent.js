import { View, Text, Button, StyleSheet, Image, Pressable, SafeAreaView, TextInput, StatusBar, FlatList, TouchableOpacity, Keyboard, KeyboardAvoidingView, Platform, ScrollView, Alert, ToastAndroid, ActivityIndicator } from 'react-native';
import { styles } from '@/app/(tabs)';
import {
  useNavigation,
} from '@react-navigation/native';
import { Link, router } from 'expo-router';
//import * as React from 'react';
import React, { useState, useCallback } from 'react';

export default function Agent() {
    const [agent, setAgent] = useState('');
    const [errors,setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const validateAgent = () =>{
      let errors = {}

      if(!agent){
        errors.agent= "Key is required";
      }

      setErrors(errors);
      return Object.keys(errors).length === 0;
  
    }

    const agentSubmit= ()=>{

        if(validateAgent()){
            
            setIsLoading(true);

            if(agent=="JU-082025"){
                ToastAndroid.show("Agent key verified", ToastAndroid.SHORT);
                setIsLoading(false);
                
            }
            else{
                 ToastAndroid.show("Wrong agent key", ToastAndroid.SHORT);
                 setIsLoading(false);
            }
        }
    }

     return (
          <ScrollView>
    
          <View>
            <Text style={{fontWeight: 'bold', marginLeft: 20, fontSize: 18,marginBottom: 20, marginTop: 30, color: '#00934e'}}>Call Us for Agent Key : 01934113117</Text>
          </View>



             <View style={{flex: 1}}>
            
                     <View style={styles.sectionStylejobin}>
                      <Image
                        source={
                            require('../assets/images/key.png')
                        }
                        style={styles.imageStyle}
                      />
                      <TextInput
                        style={{flex: 1,color: '#34a65e',}}
                        placeholder="Agent key"
                        placeholderTextColor={"#34a65e"}
                        value={agent}
                        onChangeText={setAgent}
                      />
                      {
                      errors.agent ? <Text style={styles.errortxt}>{errors.agent}</Text> : null
                      }
                      
                    </View>

                    <Pressable 
                                  onPress={agentSubmit}
                                  style={({ pressed }) => [
                                    styles.sectionStylebtn2, 
                                    {
                                      opacity: pressed || isLoading ? 0.7 : 1,
                                      flexDirection: 'row',
                                      justifyContent: 'center',
                                      alignItems: 'center',
                                      marginLeft: 20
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
                                    <Text style={{ color: 'white', fontSize: 12, }}>Submit</Text>
                                  )}
                 </Pressable>

            </View>


          </ScrollView>
    );
}