import { View, Text, Button, StyleSheet, Image, Pressable, SafeAreaView, TextInput, Alert, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { styles } from '@/app/(tabs)';
import {
  useNavigation,
} from '@react-navigation/native';
import { useState } from 'react';
import { Link, router } from 'expo-router';

export default function SearchScreen() {

  const DATA = [
    {
      id: '01',
      title: 'Repair',
      iamgeUrl: 'https://cdn-icons-png.flaticon.com/512/5064/5064596.png',
    },
    {
      id: '02',
      title: 'Clean',
      iamgeUrl: 'https://cdn-icons-png.flaticon.com/512/2885/2885352.png',
    },
    {
      id: '03',
      title: 'Fix',
      iamgeUrl: 'https://cdn-icons-png.flaticon.com/512/6672/6672054.png',
    },
    {
      id: '04',
      title: 'Repair',
      iamgeUrl: 'https://cdn-icons-png.flaticon.com/512/5064/5064596.png',
    },
    {
      id: '05',
      title: 'Clean',
      iamgeUrl: 'https://cdn-icons-png.flaticon.com/512/2885/2885352.png',
    },
    {
      id: '06',
      title: 'Fix',
      iamgeUrl: 'https://cdn-icons-png.flaticon.com/512/6672/6672054.png',
    },
  ];


  const services = [
    {
      id: '001',
      title: 'AC Service',
      iamgeUrl: 'https://cdn-icons-png.flaticon.com/512/911/911409.png',
    },
    {
      id: '002',
      title: 'Fan Service',
      iamgeUrl: 'https://cdn-icons-png.flaticon.com/512/3004/3004720.png',
    },
  ];

  const Item = ({item, onPress, backgroundColor, textColor}) => (
    <TouchableOpacity onPress={onPress} style={[{padding: 10,marginTop: 10, marginRight: 10 ,borderRadius: 10,}, {backgroundColor}]}>
      <Image source={{uri: item.iamgeUrl}} style={{height: 50, width: 50, justifyContent: 'center', alignItems: 'center'}}></Image>
      <Text style={[{textAlign: 'center', marginTop: 5,}, {color: textColor}]}>{item.title}</Text>
    </TouchableOpacity>
  );

  const ServiceItem = ({item, onPress, backgroundColor, textColor}) => (
    <TouchableOpacity onPress={onPress} style={[{padding: 12,marginTop: 10, marginRight: 10 ,borderRadius: 10, width: 180, height: 200,}, {backgroundColor}]}>
      <Text style={[{fontSize: 25, textAlign: 'center'}, {color: textColor}]}>{item.title}</Text>
      <Image source={{uri: item.iamgeUrl}} style={{height: 100, width: 100, margin: 'auto',}}></Image>
      
    </TouchableOpacity>
  );

  const [selectedId, setSelectedId] = useState();

  const renderItem = ({item}) => {
    const backgroundColor = item.id === selectedId ? '#7bb77d' : '#189947';
    const color = item.id === selectedId ? 'white' : 'white';

    return (
      <Item
        item={item}
        onPress={() => setSelectedId(item.id)}
        backgroundColor={backgroundColor}
        textColor={color}
      />
    );
  };

  const renderItem2 = ({item}) => {
    const backgroundColor = item.id = '#f9f9fc' ;
    const color = item.id = '#175f33';

    return (
      <ServiceItem
        item={item}
        // onPress={() => setSelectedId(item.id)}
        backgroundColor={backgroundColor}
        textColor={color}
      />
    );
  };




  const [search, setSearch] = useState('');
  const [errors, setErrors] = useState({});
  const navigation = useNavigation();

  const validateForm = () => {
      let errors = {};
      if(!search){
        errors.search= "Username is required";
      }

      setErrors(errors);
      return Object.keys(errors).length === 0;
  };

  const handleSubmit = () => {
    if(validateForm()){
      navigation.navigate("Otp")
    }
  };


  return (
   <ScrollView style={{backgroundColor: 'white'}}>

   <View style={{padding: 20, backgroundColor: '#61a564', height: 190, borderBottomLeftRadius: 50,}}>
    <Text style={{fontWeight: 'bold', fontSize: 20,marginTop: 20, color: 'white',}}>Welcome</Text>
    <Text style={{color: 'white', marginTop: 5,}}>Need Help?</Text>
    
    <View style={{  flexDirection: 'row', height: 50, marginTop: 20,justifyContent: 'center',
    alignItems: 'center', backgroundColor: 'white',padding: 5,borderRadius: 10,}}>
          <Image
            source={
                require('../assets/images/search.png')
            }
            style={styles.imageStyle}
          />
          <TextInput
            style={{flex: 1,color: '#34a65e',}}
            onChangeText={setSearch}
            value={search}
            placeholder="Search"
            placeholderTextColor={"#34a65e"}
            onPress={()=>{
              navigation.navigate("Searching");
            }}
          />
          {
          errors.search ? <Text style={styles.errortxt}>{errors.search}</Text> : null
          }
         
          <Pressable onPress={()=>{
           navigation.navigate("Searching");
          }}>
          <Text style={{backgroundColor: '#1a9044', padding: 10, color: 'white', borderRadius: 5,}}>Search</Text>
          </Pressable>

        </View>

        <SafeAreaView style={{padding: 10,}}>
       
    </SafeAreaView>
      
   </View>


   
   <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        extraData={selectedId}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        style={{marginLeft: 20,marginRight: 20,}}
      />


      <View style={{marginHorizontal: 20, marginTop: 25, marginBottom: 10,}}>
        <Text style={{fontSize: 25, fontWeight: 500, color: '#175f33'}}>
          Our Services
        </Text>
      </View>


      <FlatList
        data={services}
        renderItem={renderItem2}
        keyExtractor={item2 => item2.id}
        // extraData={selectedId}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        style={{marginLeft: 20,marginRight: 20,}}
      />

    <View style={{marginHorizontal: 20, marginTop: 30,}}>
        <Text style={{fontSize: 25, fontWeight: 500, color: '#175f33'}}>
          JobUniva News
        </Text>
      </View>

      <View style={{flexDirection: 'row', padding: 20, height: 170}}>

        <View style={{flex: 1, borderTopLeftRadius: 10, borderBottomLeftRadius: 10, justifyContent: 'center', alignItems: 'center'}}>
        <Image
            source={
                require('../assets/images/news.jpg')
            }
            style={{height: '100%', width: '100%',borderTopLeftRadius: 10, borderBottomLeftRadius: 10,}}
          />
        </View>

        <View style={{backgroundColor: '#f9f9fc', flex: 2, borderTopRightRadius: 10, borderBottomRightRadius: 10, padding: 20}}>

          <Text style={{fontSize: 22, fontWeight: 500, color: '#175f33',}}>
            Find Any Service
          </Text>

          <Text style={{fontSize: 16, fontWeight: 400, color: 'grey', marginTop: 7,}}>
            Have a problem with car wash?
          </Text>


          <View style={{justifyContent: 'flex-end', alignItems: 'flex-end'}}>
          <Image
              source={
                  require('../assets/images/arrow.png')
              }
              style={{height: 30, width: 30,}}
            />
          </View>

        </View>

      </View>

    </ScrollView>
    
  );
}