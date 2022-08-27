import React, {useState, useEffect} from 'react';
import {View, Text, ScrollView, StyleSheet, Image} from 'react-native';

export default function ProductInwardDetails({navigation}) {
  return (
    <View style={styles.mainBody}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          flex: 1,
        }}>
        <View style={styles.imageContentMain}>
          <View style={styles.imageContentSec}>
            <Image
              style={styles.imageContent}
              source={require('../../Images/demo.png')}
            />
          </View>
        </View>
        <View style={styles.detailsContent}>
          <View>
            <Text style={styles.products}>Product Name</Text>
            <Text style={styles.products}>Agent Name</Text>
            <Text style={styles.products}>Qunatity</Text>
            <Text style={styles.products}>Damage Products</Text>
          </View>
          <View>
            <Text style={styles.label}>:</Text>
            <Text style={styles.label}>:</Text>
            <Text style={styles.label}>:</Text>
            <Text style={styles.label}>:</Text>
          </View>
          <View>
            <Text style={styles.labels}>Product Name</Text>
            <Text style={styles.labels}>Agent Name</Text>
            <Text style={styles.labels}>Qunatity</Text>
            <Text style={styles.labels}>Damage Products</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
  },
  products: {
    fontWeight: '800',
    padding: 12,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  label: {
    fontWeight: '800',
    paddingLeft: 0,
    padding: 12,
    color: '#0D59A9',
  },
  labels: {
    paddingLeft: 30,
    padding: 12,
    color: 'black',
  },
  imageContentMain: {
    height: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
  },
  imageContentSec: {
    height: 180,
    width: 250,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  imageContent: {height: '100%', width: '100%', borderRadius: 5},
  detailsContent: {
    height: '50%',
    flexDirection: 'row',
    alignSelf: 'center',
  },
});
