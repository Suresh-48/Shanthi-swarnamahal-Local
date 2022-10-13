import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';

export default function InwardProductBillingList({navigation}) {
  const [productBillingData, setProductBillingData] = useState([]);

  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      getProductBillingData();
    }
  }, [isFocused]);

  const getProductBillingData = () => {
    Api.get('/api/v1/inward/product/billing/list').then(res => {
      setProductBillingData(res.data.data);
    });
  };

  let productBilling = productBillingData?.map(list => {
    return {key: list?.productId?.productName, value: list};
  });
  return (
    <View style={styles.mainBody}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollStyle}>
        <View style={styles.editSectionStyle}>
          <TouchableOpacity
            onPress={() => navigation.navigate('create_inward_product_billing')}
            style={styles.editButton}>
            <Text style={styles.createButtonText}>Create</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.ContainerExplore}>
          <KeyboardAvoidingView enabled>
            <FlatList
              data={productBilling}
              renderItem={({item}) => (
                <View style={styles.cardAlign}>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate(
                        'edit_product_inward_billing_details',
                        {
                          billing: item.value,
                        },
                      )
                    }
                    style={{
                      width: '100%',
                      height: '100%',
                      alignItems: 'center',
                      justifyContent: 'center',
                      alignContent: 'center',
                      borderRadius: 5,
                    }}>
                    <View style={styles.imageCard}>
                      <Image
                        source={{uri: item.value.imageUrl}}
                        style={styles.imageView}
                      />
                    </View>

                    <View
                      style={{
                        flexDirection: 'row',
                        width: '100%',
                        justifyContent: 'space-between',
                        margin: 1,
                      }}>
                      <View style={{flexDirection: 'row', paddingLeft: 10}}>
                        <Text style={styles.cardLeftText}>Product Name</Text>
                        <Text style={styles.colonStyle}>:</Text>
                        <Text style={styles.cardRightText}>
                          {item.value.productId.productName}
                        </Text>
                      </View>

                      <View style={{flexDirection: 'row', paddingRight: 10}}>
                        <Text style={styles.cardRightText}></Text>
                        <Text style={styles.cardLeftText}>Quantity</Text>
                        <Text style={styles.colonStyle}>:</Text>
                        <Text style={styles.cardRightText}>
                          {item.value.quantity}
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                </View>
              )}
            />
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
  ContainerExplore: {
    flex: 1,
    padding: 10,
    paddingTop: 30,
  },
  scrollStyle: {
    flex: 1,
    justifyContent: 'center',
    alignContent: 'center',
  },
  CardText: {
    color: '#000000',
    padding: 2,
    fontSize: 12,
    fontWeight: 'bold',
  },
  cardAlign: {
    flex: 1,
    backgroundColor: 'white',
    elevation: 18,
    justifyContent: 'center',
    alignItems: 'center',
    height: 190,
    margin: 10,
    borderRadius: 5,
  },

  editSectionStyle: {
    width: '70%',
    borderRadius: 10,
    padding: 19,
    paddingBottom: 2,
    paddingTop: 10,
    justifyContent: 'center',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  editButton: {
    backgroundColor: '#0D59A9',
    width: 150,
    height: 40,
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
  imageCard: {
    borderRadius: 14,
    width: '99%',
    height: '85%',
    alignSelf: 'center',
  },
  imageView: {
    width: '100%',
    height: '100%',
    borderRadius: 5,
  },
  cardLeftText: {
    padding: 2,
    paddingRight: 0,
    fontSize: 15,
    fontWeight: 'bold',
  },
  colonStyle: {
    padding: 2,
    paddingLeft: 2,
    fontSize: 15,
    fontWeight: 'bold',
  },
  cardRightText: {padding: 2, paddingLeft: 1, fontSize: 14},
});
