import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
} from 'react-native';

export default function ProductInwardDetails({navigation}) {
  return (
    <View style={styles.mainBody}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          flex: 1,
          justifyContent: 'center',
          alignContent: 'center',
        }}>
        <View>
          <KeyboardAvoidingView enabled>
            <Text style={styles.label}>Product Name:</Text>
            <View style={styles.sectionStyle}></View>

            <Text style={styles.label}>Agent Name:</Text>
            <View style={styles.sectionStyle}></View>
            <Text style={styles.label}>Qunatity:</Text>
            <View style={styles.sectionStyle}></View>
            <Text style={styles.label}>Damage Products:</Text>
            <View style={styles.sectionStyle}></View>
          </KeyboardAvoidingView>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
  },

  label: {
    fontWeight: 'bold',
    fontSize: 15,
    paddingLeft: 15,
    color: '#0D59A9',
  },
  sectionStyle: {
    width: '100%',
    borderRadius: 10,
    padding: 15,
    paddingTop: 5,
    justifyContent: 'center',
  },
});
