import { Text, View, StyleSheet, ToastAndroid } from 'react-native';
 import { Link } from 'expo-router';
 import NetInfo from '@react-native-community/netinfo';
 import { useEffect } from 'react'; 

 import LoadingScreen from '../LoadingScreen';


const App = () => {
  useEffect(() => {
  let debounceTimer:any;

  const unsubscribe = NetInfo.addEventListener(state => {
    clearTimeout(debounceTimer); // Clear previous timer
    debounceTimer = setTimeout(() => {
      console.log("Connection state changed:", state.isConnected);
      if (state.isConnected) {
        ToastAndroid.show("Internet connected", ToastAndroid.SHORT);
      } else {
        ToastAndroid.show("Internet disconnected", ToastAndroid.SHORT);
      }
    }, 500); // Wait 500ms before showing the alert
  });

  return () => {
    clearTimeout(debounceTimer); // Cleanup timer
    unsubscribe();
  };
}, []);
}


export default function Index() {
  App();
  return (
    <View>
      <LoadingScreen />
      </View>

  );
}

export const styles = StyleSheet.create({

  //Home Page / Home Screen

  mainview:{
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    height: '100%',
    width: '100%',
  
  },
  topbox:{
    position: 'absolute',
    top: 0,
    left: 0,
    width: '15%',
    height: '10%',
    backgroundColor: '#1a9044',
    borderBottomRightRadius: 10,
  },
  bottombox:{
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: '15%',
    height: '10%',
    backgroundColor: '#1a9044',
    borderTopLeftRadius: 10,
  },
  logoimg:{
    width: 250,
    height: 250,
  },
  zarin:{
    color: '#1a9044',
    fontSize: 23,
    textAlign: 'center',
    marginLeft: 40,
    marginRight: 40,
    marginBottom: 20,
    marginTop: 15,
    fontWeight: 'bold',

  },

  btnview:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 100,
  },

  
  search:{
    color: 'white',
    backgroundColor: '#1a9044',
    paddingLeft: 40,
    paddingRight: 40,
    padding: 20,
    borderRadius: 7,
  },

  job:{
    color: 'white',
    backgroundColor: '#1a9044',
    paddingLeft: 40,
    paddingRight: 40,
    padding: 20,
    borderRadius: 7,
    marginLeft: 10,
  },


  // Login Page / Login Screen

  logintopgreen:{
    backgroundColor: '#61a564', 
    height: 110,
    borderBottomRightRadius: 15,
    borderBottomLeftRadius: 15,
  },

  jobtxt:{
    color: 'white', 
    fontSize: 20,
    padding: 30,
    fontWeight: 'bold',
    marginTop: 10,
  },

  welcometxt:{
    fontSize: 17,
    fontWeight: 'bold',
    padding: 20,
    color: '#175f33',
    marginTop: 15,
  },

  welcometxt2:{
    fontSize: 19,
    fontWeight: '700',
    paddingLeft: 22,
    color: '#175f33',
  },

  container: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    marginTop: 20,
  },
  
  sectionStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
    margin: 10,
    marginTop: 10,
    marginRight: 45,
    marginLeft: 20,
    borderWidth: 1,
    borderColor: '#34a65e',
    padding: 10,
    borderRadius: 10,
  },

  sectionStylebtn: {
   backgroundColor: '#1a9044',
   width: 100,
   padding: 20,
   height: 60,
   marginLeft: 20,
   borderRadius: 7,
   marginTop: 10,

  },

  signin:{
    backgroundColor: '#1a9044',
    height: 60,
    marginLeft: 20,
    borderRadius: 7,
    marginTop: 10,
    width: 100,
    textAlign: 'center',
    
  },

  signintxt:{
    color: 'white',
    textAlign: 'center',
    marginTop: 20,
  },

  imageStyle: {
    padding: 10,
    margin: 5,
    marginRight: 10,
    height: 22,
    width: 22,
    resizeMode: 'stretch',
    alignItems: 'center',
   
  },

  jobin:{
    color: 'white',
    backgroundColor: '#175f33',
    width: 160,
    padding: 15,
    borderRadius: 7,
    margin: 'auto',
    marginTop: '20%',
    textAlign: 'center',
  },

  errortxt:{
    color: 'red',
  },



  //OTP Code Screen

  logintopgreenotp:{
    backgroundColor: '#61a564', 
    borderBottomRightRadius: 15,
    borderBottomLeftRadius: 15,
    paddingBottom: 12,
  },

  inputnumberotp:{
    height: 60,
    marginLeft: 20,
    marginRight: 45,
    borderWidth: 1,
    borderColor: '#34a65e',
    color: 'white',
    padding: 10,
    borderRadius: 10,
    backgroundColor: 'green',
  },

  submitotp:{
    color: '#34a65e',
    width: 100,
    padding: 14,
    borderRadius: 7,
    borderColor: '#34a65e',
    borderWidth: 1,
    marginLeft: 20,
    marginTop: 15,
    textAlign: 'center',
  },

  jobinotp:{
    color: 'white',
    backgroundColor: '#175f33',
    width: 160,
    padding: 15,
    borderRadius: 7,
    margin: 'auto',
    marginTop: '50%',
    textAlign: 'center',
  },


  //Welcome Screen

  welcomeview:{
    justifyContent: 'center',
    alignItems: 'center',
    margin: 'auto',
  },

  textcenter:{
    textAlign: 'center',
  },

  haveproblem:{
    fontSize: 19,
    paddingLeft: 30,
    paddingRight: 30,
    color: '#175f33',
    textAlign: 'center',
  },

  backtohome:{
    color: 'white',
    backgroundColor: '#175f33',
    width: 160,
    padding: 15,
    borderRadius: 7,
    margin: 'auto',
    marginTop: '10%',
    textAlign: 'center',
  },


  //JobIn


  sectionStylejobin: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    margin: 5,
    marginTop: 5,
    marginRight: 45,
    marginLeft: 20,
    borderWidth: 1,
    borderColor: '#34a65e',
    padding: 5,
    borderRadius: 7,
    
  },

  sectionStyledropdownpicker:{
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    margin: 5,
    marginTop: 15,
    marginBottom: 15,
    marginRight: 35,
    marginLeft: 10,
    padding: 10,
    borderRadius: 7,
  },

  radiobtn:{
    flexDirection: 'row',
    height: 40,
    marginLeft: 10,
    marginBottom: 0,
    padding: 10,
    borderRadius: 7,
  },

  sectionStylebtn2: {
    backgroundColor: '#1a9044',
    width: 100,
    padding: 20,
    height: 60,
    marginLeft: 10,
    borderRadius: 7,
    marginTop: 4,
 
   },

  registerbtn:{
    flexDirection: 'row',
    height: 40,
    padding: 10,
    borderRadius: 7,
  },


 




});