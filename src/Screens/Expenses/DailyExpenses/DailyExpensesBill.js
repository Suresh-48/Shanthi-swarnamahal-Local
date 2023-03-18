import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Dropdown} from 'react-native-element-dropdown';

function DailyExpensesBill() {
  return (
    <View style={styles.mainDiv}>
      <View style={styles.secDiv}>
        <View></View>
      </View>
    </View>
  );
}

export default DailyExpensesBill;

const styles = StyleSheet.create({
  mainDiv: {flex: 1},
  secDiv: {padding: 20, flex: 1},
});
