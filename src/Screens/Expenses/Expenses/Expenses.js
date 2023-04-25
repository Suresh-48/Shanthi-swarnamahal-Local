import React from 'react';
import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';

function Expenses({navigation}) {
  return (
    <View style={styles.mainDiv}>
      <View style={styles.secDiv}>
        <View style={styles.btnDivOne}>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.navigate('daily_expenses_tabRoot')}>
            <Text style={styles.txt}>Daily Expenses</Text>
          </TouchableOpacity>
        </View>
        {/* <View style={styles.btnDivOne}>
          <TouchableOpacity style={styles.btn}  onPress={() => navigation.navigate('amc_expenses_tabRoot')}>
            <Text style={styles.txt}>AMC Expenses</Text>
          </TouchableOpacity>
        </View> */}
      </View>
    </View>
  );
}

export default Expenses;

const styles = StyleSheet.create({
  mainDiv: {flex: 1},
  secDiv: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btn: {
    backgroundColor: '#0D59A9',
    width: '80%',
    height: 100,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnDivOne: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    paddingBottom: 10,
  },
  txt: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
});
