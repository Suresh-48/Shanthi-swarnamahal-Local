import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';

function UsersList(props) {
  return (
    <View>
      <View>
        <TouchableOpacity
          onPress={() => props.navigation.navigate('users_create_screen')}>
          <Text>Add User</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default UsersList;
