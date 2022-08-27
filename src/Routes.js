import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {View} from 'react-native';

//COMPONENTS
import Login from './Screens/Login/Login';
import ForgotPassword from './Screens/Login/ForgotPassword';
import GetStartedScreen from './Screens/Login/GetStartedScreen';
import CreateTechnician from './Screens/Technician/CreateTechnician';
import EditTechnician from './Screens/Technician/EditTechnician';
import TechniciansList from './Screens/Technician/TechniciansList';
import CreateEmployee from './Screens/Employee/CreateEmployee';
import EditEmployee from './Screens/Employee/EditEmployee';
import EmployeesList from './Screens/Employee/EmployeesList';
import CustomDrawer from './CustomDrawer';
import Settings from './Screens/Settings/Index';
import HomeScreen from './Screens/HomeScreen/Index';
import ProductInward from './Screens/Inward/ProductInward';
import ProductInwardList from './Screens/Inward/ProductInwardList.js';
import ProductInwardDetails from './Screens/Inward/ProductInwardDetails.js';

//ICONS
import Icon from 'react-native-vector-icons/FontAwesome';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import IconTech from 'react-native-vector-icons/MaterialIcons';
import IconMan from 'react-native-vector-icons/Entypo';
import IconSettings from 'react-native-vector-icons/Ionicons';
import IconMat from 'react-native-vector-icons/MaterialCommunityIcons';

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
        component={EmployeesList}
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
        component={TechniciansList}
      />
      <Drawer.Screen
        name="product_inward_list"
        options={{
          title: 'Product Inward List',
          headerStyle: {
            backgroundColor: '#0D59A9',
          },
          headerTintColor: '#fff',
          drawerLabel: 'Inward',
          drawerIcon: ({color}) => (
            <View style={{width: 25}}>
              <IconUser name="toolbox" size={22} color={color} />
            </View>
          ),
        }}
        component={ProductInwardList}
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
          name="create_employee"
          options={{
            title: 'Create Employee',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={CreateEmployee}
        />
         <Stack.Screen
          name="edit_employee"
          options={{
            title: 'Edit Employee',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={EditEmployee}
        />
        <Stack.Screen
          name="product_inward"
          options={{
            title: 'Create Product Inward',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={ProductInward}
        />
        <Stack.Screen
          name="product_inward_details"
          options={{
            title: 'Product Inward Details',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={ProductInwardDetails}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default Routes;
