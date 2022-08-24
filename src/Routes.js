// import React from 'react';
// import {Router, Scene} from 'react-native-router-flux';
// import getStartedScreen from './screens/getStartedScreen.js';
// import Login from './screens/Login.js';
// import ForgotPassword from './screens/ForgotPassword.js';
// import { Text, View } from 'react-native';
// import { DrawerActions, NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { createDrawerNavigator } from '@react-navigation/drawer';

// function Routes  () {
//   return(
//   <NavigationContainer>
//     {/* <Stack.Navigator>
//       <Stack.Screen name='home' component={Login}>

//       </Stack.Screen>
//     </Stack.Navigator> */}
//     <DrawerActions.Navigator>
//       <DrawerActions.Screen name='Forgot Password' component={<Login/>}/>
//     </DrawerActions.Navigator>
//   </NavigationContainer>
//   // <Router>
//   //   <Scene>
//   //     <Scene key="Get started" component={getStartedScreen} initial={true} />
//   //     <Scene key="Login" component={Login} />
//   //     <Scene
//   //       key="ForgotPassword"
//   //       component={ForgotPassword
//   //       title="Forgot Password"
//   //     />
//   //   </Scene>
//   // </Router>
//   )
//   };
// export default Routes;
// import React, {useEffect, useState} from 'react';
// import {StyleSheet, View, Image} from 'react-native';
// import Routes from './src/Routes.js';

// export default function App(props) {
//   const [isVisible, setIsvisible] = useState(true);

//   useEffect(() => {
//     setTimeout(function () {
//       Hide_Splash_Screen();
//     }, 3000);
//   }, []);

//   const Hide_Splash_Screen = () => {
//     setIsvisible(false);
//   };
//   let Splash_Screen = (
//     <View style={styles.SplashScreen_RootView}>
//       <View style={styles.SplashScreen_ChildView}>
//         <Image
//           source={require('./src/images/ssmSplashImage.png')}
//           style={styles.imageStyle}
//         />
//       </View>
//     </View>
//   );
//   return (
//     <View style={{flex: 1, paddingTop: Platform.OS === 'ios' ? 20 : 0}}>
//       <Routes />
//       {isVisible === true ? Splash_Screen : null}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   SplashScreen_RootView: {
//     justifyContent: 'center',
//     flex: 1,
//     position: 'absolute',
//     width: '100%',
//     height: '100%',
//   },

//   SplashScreen_ChildView: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'white',
//     flex: 1,
//   },
// });

import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createDrawerNavigator} from '@react-navigation/drawer';
import Login from './screens/Login';
import ForgotPassword from './screens/ForgotPassword';
import GetStartedScreen from './screens/GetStartedScreen';
import CreateTechnician from './Technician/CreateTechnician';
import EditTechnician from './Technician/EditTechnician';
import TechnicianCard from './Technician/TechnicianCard';
import CreateUser from './Users/CreateUser';
import UserList from './Users/UserList';
import CustomDrawer from './CustomDrawer';
import Icon from 'react-native-vector-icons/FontAwesome';
import IconList from 'react-native-vector-icons/FontAwesome5';
import IconMan from 'react-native-vector-icons/Entypo';
import EditIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import {View} from 'react-native';

const Drawer = createDrawerNavigator();
// navigation.openDrawer();

const Stack = createNativeStackNavigator();

function DrawerRoot() {
  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawer {...props} />}
      initialRouteName="getStarted"
      screenOptions={{
        drawerActiveBackgroundColor: '#0D59A9',
        drawerActiveTintColor: '#fff',
        drawerInactiveTintColor: 'black',
        drawerLabelStyle: {
          marginLeft: -20,
          fontFamily: 'Roboto-Medium',
          fontSize: 16,
          fontWeight: '600',
        },
      }}>
      <Drawer.Screen
        name="create_technician"
        options={{
          title: 'Create Technician',
          headerStyle: {
            backgroundColor: '#0D59A9',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },

          drawerLabel: 'Technician',
          drawerIcon: ({color}) => (
            <View style={{width: 25}}>
              <IconMan name="man" size={22} color={color} />
            </View>
          ),
        }}
        component={CreateTechnician}
      />
      <Drawer.Screen
        name="edit_technician"
        options={{
          title: 'Edit Technician',
          headerStyle: {
            backgroundColor: '#0D59A9',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          drawerLabel: 'Edit Technician',
          drawerIcon: ({color}) => (
            <View style={{width: 25}}>
              <EditIcon name="human-edit" size={22} color={color} />
            </View>
          ),
        }}
        component={EditTechnician}
      />
      <Drawer.Screen
        name="technician_card"
        options={{
          title: 'Technicians List',
          headerStyle: {
            backgroundColor: '#0D59A9',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          drawerLabel: 'Technicians List',
          drawerIcon: ({color}) => (
            <View style={{width: 25}}>
              <IconList name="clipboard-list" size={22} color={color} />
            </View>
          ),
        }}
        component={TechnicianCard}
      />
      <Drawer.Screen
        name="create_user"
        options={{
          title: 'User',
          headerStyle: {
            backgroundColor: '#0D59A9',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          drawerLabel: 'User',
          drawerIcon: ({color}) => (
            <View style={{width: 25}}>
              <Icon name="user" size={22} color={color} />
            </View>
          ),
        }}
        component={CreateUser}
      />
      <Drawer.Screen
        name="user_list"
        options={{
          title: 'Users List',
          headerStyle: {
            backgroundColor: '#0D59A9',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          drawerLabel: 'Users List',
          drawerIcon: ({color}) => (
            <View style={{width:25}}>
            <Icon name="users" size={18} color={color} />
            </View>
          ),
        }}
        component={UserList}
      />
    </Drawer.Navigator>
  );
}

function Routes() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="drawer_root"
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen name="get_started" component={GetStartedScreen} />
        <Stack.Screen name="login" component={Login} />
        <Stack.Screen name="drawer_root" component={DrawerRoot} />
        <Stack.Screen name="forgot_password" component={ForgotPassword} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default Routes;
