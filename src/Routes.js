import React from 'react';
import {Router, Scene} from 'react-native-router-flux';
import getStartedScreen from './screens/getStartedScreen.js';
import Login from './screens/Login.js';
import ForgotPassword from './screens/ForgotPassword.js';

const Routes = () => (
  <Router>
    <Scene>
      <Scene key="Get started" component={getStartedScreen} initial={true} />
      <Scene key="Login" component={Login} />
      <Scene
        key="ForgotPassword"
        component={ForgotPassword}
        title="Forgot Password"
      />
    </Scene>
  </Router>
);
export default Routes;
