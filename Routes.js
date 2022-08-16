import React, { Component } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Router, Scene, Actions } from 'react-native-router-flux';

export default class Routes extends Component {

  render() {
    const InboxIcon = () => {
        return (
          <View style={{ marginRight: 15 }}>
            <TouchableOpacity onPress={() => Actions.HomeMenu()}>
              <Icon name="home" type="font-awesome" size={30} color="white" />
            </TouchableOpacity>
          </View>
        );
      };
    return (
        <Router
        navigationBarStyle={styles.navBar}
        titleStyle={styles.navTitle}
        backButtonTextStyle={{ color: '#fff' }}
        navigationBarStyle={styles.navBar}
        backButtonTintColor="#fff"
        back={true}
        leftButtonStyle={{ color: '#fff', tintColor: '#fff' }}>
            <Scene key="root" gesturesEnabled={false}>
            <Scene
              key="HomeMenu"
              component={HomeMenu}
              hideNavBar={true}
              initial={true}
            />
            </Scene>
            </Router>
    )
  }
}
const styles = StyleSheet.create({
    navBar: {
      backgroundColor: '#3385ff',
    },
    navTitle: {
      color: 'white',
      fontWeight: 'bold',
    },
  });
