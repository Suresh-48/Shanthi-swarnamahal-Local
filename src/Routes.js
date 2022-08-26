import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import getStartedScreen from './Screens/GetStartedScreen.js';
import Login from './Screens/Login.js';
import ForgotPassword from './Screens/ForgotPassword.js';
import ProductInward from './Screens/Inward/ProductInward';
import ProductInwardList from './Screens/Inward/ProductInwardList';
import ProductInwardDetails from './Screens/Inward/ProductInwardDetails';

const Stack = createNativeStackNavigator();

const Routes = () => {
  return (
    <NavigationContainer initialRouteName="ProductInwardList">
      <Stack.Navigator>
        <Stack.Screen
          name="Login"
          component={Login}
          options={{
            title: 'Login',
          }}
        />
        <Stack.Screen
          name="ProductInwardDetails"
          component={ProductInwardDetails}
          options={{
            title: 'Inward Product Details',
          }}
        />
        <Stack.Screen
          name="ProductInwardList"
          component={ProductInwardList}
          options={{
            title: 'Product Inward List',
          }}
        />
        <Stack.Screen
          name="ProductInward"
          component={ProductInward}
          options={{
            title: 'Create New Inward',
          }}
        />
        <Stack.Screen
          name="Get Started"
          component={getStartedScreen}
          options={{
            title: 'Get Started',
          }}
        />

        <Stack.Screen
          name="ForgotPassword"
          component={ForgotPassword}
          options={{
            title: 'Forgot Password',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>

    // <NavigationContainer>
    //   <Stack.Navigator>
    //     <Stack.Screen
    //       name="Home"
    //       component={HomeScreen}
    //       options={{ title: 'Welcome' }}
    //     />
    //     <Stack.Screen name="Profile" component={ProfileScreen} />
    //   </Stack.Navigator>
    // </NavigationContainer>
  );
  // <NavigationContainer>
  //   <Scene>
  //     <Scene key="Get started" component={getStartedScreen} />
  //     <Scene key="Login" component={Login} />
  //     <Scene
  //       key="ForgotPassword"
  //       component={ForgotPassword}
  //       title="Forgot Password"
  //     />
  //     <Scene
  //       key="ProductInvoice"
  //       component={ProductInward}
  //       title="Create New Inward"
  //       initial={true}
  //     />
  //   </Scene>
  // </NavigationContainer>
};
export default Routes;
