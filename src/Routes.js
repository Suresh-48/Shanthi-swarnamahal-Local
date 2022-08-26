import * as React from 'react';
import {View} from 'react-native';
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
import EmployeeList from './Employee/EmployeesList';
import CustomDrawer from './CustomDrawer';
import Settings from './screens/Settings';
import HomeScreen from './HomeScreen/Index';
import ProductInward from './Screens/Inward/ProductInward';
import ProductInwardList from './Screens/Inward/ProductInwardList.js';
import ProductInwardDetails from './Screens/Inward/ProductInwardDetails.js';

//ICONS
import IconUser from 'react-native-vector-icons/FontAwesome5';
import IconTech from 'react-native-vector-icons/MaterialIcons';
import IconSettings from 'react-native-vector-icons/Ionicons';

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
          name="inward_product"
          options={{
            title: 'Inward',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={ProductInward}
        />
        <Stack.Screen
          name="inward_product_list"
          options={{
            title: 'Inward',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={ProductInwardList}
        />
        <Stack.Screen
          name="inward_product_details"
          options={{
            title: 'Inward',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={ProductInwardDetails}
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
