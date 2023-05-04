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
  TextInput,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';
import IconUser from 'react-native-vector-icons/FontAwesome5';

export default function InwardProductBillingList(props) {
  // const [productDetail, setProducDetail] = useState(props.route.params.product);
  const [productBillingData, setProductBillingData] = useState([]);
  const [billingData, setBillingData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const isFocused = useIsFocused();

  // useEffect(() => {
  //   if (isFocused) {
  //     getIndividualProductBilling();
  //   }
  //   return () => {
  //     setIsLoading(true);
  //   };
  // }, [isFocused]);

  // const getIndividualProductBilling = () => {
  //   const id = productDetail._id;
  //   Api.get(`/api/v1/inward/product/billing/individual/${id}`).then(res => {
  //     setProductBillingData(res?.data?.data);
  //     setBillingData(res?.data?.data);
  //     setIsLoading(false);
  //     setRefreshing(false);
  //   });
  // };

  const searchFilterFunction = text => {
    const newData = billingData.filter(item => {
      const itemData = `${item.productId?.productName.toUpperCase()}`;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setProductBillingData(newData);
  };

  let productBilling = productBillingData?.map(list => {
    return {key: list?.productId?.productName, value: list};
  });
  return (
    // <View style={styles.mainBody}>
    //   {isLoading ? (
    //     <ActivityIndicator size={38} color={'#0D59A9'} />
    //   ) : (
        <View style={{flex: 1}}>
          <View style={styles.topMain}>
            <View style={styles.editSectionStyle}>
              <TouchableOpacity
                onPress={() =>
                  props.navigation.navigate('create_inward_product_billing')
                  // props.navigation.navigate('create_inward_product_billing', {
                  //   productDetail: productDetail,
                  // })
                }
                style={styles.editButton}>
                <Text style={styles.createButtonText}>Create</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.topSec}>
              <IconUser name="search" size={18} color={'#0D59A9'} />
              <TextInput
                placeholder="Search Product..."
                onChangeText={values => {
                  searchFilterFunction(values);
                  setSearchValue(values);
                }}
                value={searchValue}
                style={styles.textStyle}
              />
            </View>
          </View>
          {/* <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollStyle}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => {
                  setRefreshing(true);
                  getIndividualProductBilling();
                }}
                colors={['#0D59A9']}
                progressBackgroundColor="#fff"
              />
            }>
            <View style={styles.ContainerExplore}>
              <KeyboardAvoidingView enabled>
                {productBilling?.length > 0 ? (
                  <FlatList
                    data={productBilling}
                    renderItem={({item}) => (
                      <View style={styles.cardAlign}>
                        <TouchableOpacity
                          onPress={() =>
                            props.navigation.navigate(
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
                              source={
                                item?.value.imageUrl
                                  ? {uri: item.value.imageUrl}
                                  : require('../../Images/NoImg.png')
                              }
                              style={styles.imageView}
                            />
                          </View>

                          <View
                            style={{
                              width: '100%',
                              justifyContent: 'space-between',
                              margin: 1,
                            }}>
                            <View
                              style={{
                                flexDirection: 'row',
                                paddingLeft: 0,
                              }}>
                              <Text style={styles.cardLeftText}>
                                Product Name
                              </Text>
                              <Text style={styles.colonStyle}>:</Text>
                              <Text
                                style={styles.cardRightText}
                                numberOfLines={1}>
                                {item.value.productId.productName}
                              </Text>
                            </View>

                            <View
                              style={{flexDirection: 'row', paddingRight: 10}}>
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
                ) : (
                  <View style={styles.noContentView}>
                    <Text style={styles.noCOntentText}>
                      Billings Yet To Be Created...!
                    </Text>
                  </View>
                )}
              </KeyboardAvoidingView>
            </View>
          </ScrollView> */}
        </View>
    //   )}
    // </View>
  );
}

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  ContainerExplore: {
    flex: 1,
    padding: 10,
    paddingTop: 5,
    paddingBottom: 0,
  },
  scrollStyle: {
    justifyContent: 'center',
    alignContent: 'center',
  },
  topMain: {
    padding: 20,
    paddingTop: 15,
    height: 120,
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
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
    elevation: 8,
    justifyContent: 'center',
    alignItems: 'center',
    height: 195,
    margin: 10,
    borderRadius: 5,
  },

  editSectionStyle: {
    width: '100%',
    borderRadius: 10,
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
    height: '71%',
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
  cardRightText: {padding: 2, paddingLeft: 1, fontSize: 14, width: '65%'},
  topSec: {
    backgroundColor: 'white',
    width: '100%',
    height: 45,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    margin: 15,
  },
  noCOntentText: {fontSize: 16},
  noContentView: {
    height: 500,
    width: '100%',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  textStyle: {
    width: '90%',
    paddingLeft: 15,
  },
});

