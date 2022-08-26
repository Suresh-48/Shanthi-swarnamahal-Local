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

//COMPONENTS
import Login from './screens/Login';
import ForgotPassword from './screens/ForgotPassword';
import GetStartedScreen from './screens/GetStartedScreen';
import CreateTechnician from './Technician/CreateTechnician';
import EditTechnician from './Technician/EditTechnician';
import TechnicianCard from './Technician/TechniciansList';
import CreateEmployee from './Employee/CreateEmployee';
import EmployeeList from './Employee/EmployeesList';
import CustomDrawer from './CustomDrawer';
import Settings from './screens/Settings';
import HomeScreen from './HomeScreen/Index';

//ICONS
import Icon from 'react-native-vector-icons/FontAwesome';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import IconTech from 'react-native-vector-icons/MaterialIcons';
import IconMan from 'react-native-vector-icons/Entypo';
import IconSettings from 'react-native-vector-icons/Ionicons';
import IconMat from 'react-native-vector-icons/MaterialCommunityIcons';
import {View} from 'react-native';
import Inward from './Products/Inward';
import Outward from './Products/Outward';

const Drawer = createDrawerNavigator();
// navigation.openDrawer();

const Stack = createNativeStackNavigator();

function DrawerRoot() {
  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawer {...props} />}
      initialRouteName="home_screen"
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
        name="home_screen"
        options={{
          title: 'Home',
          headerStyle: {
            backgroundColor: '#0D59A9',
          },
          headerTintColor: '#fff',
          drawerLabel: 'Home',
          drawerIcon: ({color}) => (
            <View style={{width: 25}}>
              <IconSettings name="home" size={22} color={color} />
            </View>
          ),
        }}
        component={HomeScreen}
      />
      <Drawer.Screen
        name="employee"
        options={{
          title: 'Employee List',
          headerStyle: {
            backgroundColor: '#0D59A9',
          },
          headerTintColor: '#fff',
          drawerLabel: 'Employees',
          drawerIcon: ({color}) => (
            <View style={{width: 25}}>
              <IconUser name="user-tie" size={22} color={color} />
            </View>
          ),
        }}
        component={EmployeeList}
      />
      <Drawer.Screen
        name="technician_list"
        options={{
          title: 'Technicians List',
          headerStyle: {
            backgroundColor: '#0D59A9',
          },
          headerTintColor: '#fff',
          drawerLabel: 'Technicians',
          drawerIcon: ({color}) => (
            <View style={{width: 25}}>
              <IconTech name="handyman" size={22} color={color} />
            </View>
          ),
        }}
        component={TechnicianCard}
      />
      <Drawer.Screen
        name="products"
        options={{
          title: 'Products',
          headerStyle: {
            backgroundColor: '#0D59A9',
          },
          headerTintColor: '#fff',
          drawerLabel: 'Products',
          drawerIcon: ({color}) => (
            <View style={{width: 25}}>
              <IconUser name="toolbox" size={22} color={color} />
            </View>
          ),
        }}
        component={Settings}
      />
      <Drawer.Screen
        name="settings"
        options={{
          title: 'Settings',
          headerStyle: {
            backgroundColor: '#0D59A9',
          },
          headerTintColor: '#fff',
          drawerLabel: 'Settings',
          drawerIcon: ({color}) => (
            <View style={{width: 25}}>
              <IconSettings name="settings" size={22} color={color} />
            </View>
          ),
        }}
        component={Settings}
      />
    </Drawer.Navigator>
  );
}

function Routes() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="get_started">
        <Stack.Screen
          name="get_started"
          options={{
            headerShown: false,
          }}
          component={GetStartedScreen}
        />
        <Stack.Screen
          name="login"
          options={{
            headerShown: false,
          }}
          component={Login}
        />
        <Stack.Screen
          name="drawer_root"
          options={{
            headerShown: false,
          }}
          component={DrawerRoot}
        />
        <Stack.Screen
          name="forgot_password"
          options={{
            title: 'Create Technician',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={ForgotPassword}
        />
        <Stack.Screen
          name="create_technician"
          options={{
            title: 'Create Technician',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={CreateTechnician}
        />
        <Stack.Screen
          name="edit_technician"
          options={{
            title: 'Edit Technician',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={EditTechnician}
        />
        <Stack.Screen
          name="in_ward"
          options={{
            title: 'Inward',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={Inward}
        />
        <Stack.Screen
          name="out_ward"
          options={{
            title: 'Outward',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={Outward}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default Routes;
