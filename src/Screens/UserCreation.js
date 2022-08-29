import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';

export default function UserCreation({navigation}) {
  return (
    <View style={styles.mainView}>
      <View style={styles.mainViewSec}>
        <View style={styles.viewContent}>
          <View style={styles.editSectionStyle}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => navigation.navigate('super_admin_create')}>
              <Text style={styles.createButtonText}>Create Super Admin</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.editSectionStyle}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => navigation.navigate('admin_create')}>
              <Text style={styles.createButtonText}>Create Admin</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.editSectionStyle}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => navigation.navigate('create_employee')}>
              <Text style={styles.createButtonText}>Create Employee</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.editSectionStyle}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => navigation.navigate('create_technician')}>
              <Text style={styles.createButtonText}>Create Technician</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {flex: 1},
  mainViewSec: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  viewContent: {
    backgroundColor: 'white',
    width: 300,
    height: 300,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    elevation: 7,
  },
  editSectionStyle: {
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    padding: 8,
  },
  editButton: {
    backgroundColor: '#0D59A9',
    width: 200,
    height: 45,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
});