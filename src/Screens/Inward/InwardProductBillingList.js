import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import moment from 'moment';
import {Card} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function InwardProductBillingList(props) {
  // const [productDetail, setProducDetail] = useState(props.route.params.product);
  const [productBillingData, setProductBillingData] = useState([]);
  const [billingData, setBillingData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [dataAccess, setDataAccess] = useState('');
  const [userRole, setUserRole] = useState('');

  const isFocused = useIsFocused();

  useEffect(() => {
    async function fetchData() {
      try {
        const value = await AsyncStorage.getItem('dataAccess');
        if (value !== null) {
          // The value previously saved in AsyncStorage as a string
          const dataAccess = JSON.parse(value);
          // Do something with the retrieved dataAccess object
          setDataAccess(dataAccess);
        }

        const userRole = await AsyncStorage.getItem('role');
        setUserRole(userRole);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();

    if (isFocused) {
      getIndividualProductBilling();
    }
    return () => {
      setIsLoading(true);
    };
  }, [isFocused]);

  const getIndividualProductBilling = () => {
    Api.get(`/api/v1/inward/product/billing/list`).then(res => {
      setProductBillingData(res?.data?.data);
      setBillingData(res?.data?.data);
      setIsLoading(false);
      setRefreshing(false);
    });
  };

  const searchFilterFunction = text => {
    const newData = billingData.filter(item => {
      const itemData = `${item?.dealerId?.agencyName.toUpperCase()} ${item?.totalAmount.toUpperCase()}`;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setProductBillingData(newData);
  };

  let productBilling = productBillingData?.map(list => {
    return {key: list?.productId?.productName, value: list};
  });

  return (
    <View style={styles.mainBody}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={{flex: 1}}>
          <View style={styles.topMain}>
            <View style={styles.editSectionStyle}>
              {userRole === 'super_admin' || dataAccess[0]?.inwardCreate ? (
                <TouchableOpacity
                  onPress={() =>
                    props.navigation.navigate('create_inward_product_billing')
                  }
                  style={styles.editButton}>
                  <Text style={styles.createButtonText}>Create</Text>
                </TouchableOpacity>
              ) : null}
            </View>
            {userRole === 'super_admin' ||
            dataAccess[0]?.inwardView ||
            dataAccess[0]?.inwardEdit ||
            dataAccess[0]?.inwardDelete ? (
              <View style={styles.topSec}>
                <IconUser name="search" size={18} color={'#0D59A9'} />
                <TextInput
                  placeholder="Search Dealer Or Amount..."
                  onChangeText={values => {
                    searchFilterFunction(values);
                    setSearchValue(values);
                  }}
                  value={searchValue}
                  style={styles.textStyle}
                />
              </View>
            ) : null}
          </View>
          {userRole === 'super_admin' ||
          dataAccess[0]?.inwardView ||
          dataAccess[0]?.inwardEdit ||
          dataAccess[0]?.inwardDelete ? (
            <View style={styles.ContainerExplore}>
              {productBilling?.length > 0 ? (
                <FlatList
                  data={productBilling}
                  keyExtractor={(item, index) => {
                    index.toString();
                  }}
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
                  }
                  renderItem={({item}) => {
                    return (
                      <View style={styles.cardAlign}>
                        <Card style={styles.technicianCard} elevation={3}>
                          <TouchableOpacity
                            onPress={() => {
                              if (
                                userRole === 'super_admin' ||
                                dataAccess[0]?.inwardEdit
                              ) {
                                props.navigation.navigate(
                                  'edit_product_inward_billing_details',
                                  {
                                    billing: item.value,
                                  },
                                );
                              }
                            }}
                            style={styles.technicianCardTouchable}>
                            <View style={styles.mainContent}>
                              <View style={styles.contentBottom}>
                                <Text style={styles.contentText}>
                                  Dealer Name
                                </Text>
                                <Text style={styles.contentText}>Amount</Text>
                                <Text style={styles.contentText}>Date</Text>
                                <Text style={styles.contentText}>
                                  Payment Status
                                </Text>
                              </View>
                              <View style={{padding: 5}}>
                                <Text style={styles.colonStyle}> :</Text>
                                <Text style={styles.colonStyle}> :</Text>
                                <Text style={styles.colonStyle}> :</Text>
                                <Text style={styles.colonStyle}> :</Text>
                              </View>
                              <View style={styles.contentBottom}>
                                <Text style={styles.contentBottomOne}>
                                  {item?.value?.dealerName}
                                </Text>
                                <Text style={styles.contentBottomOne}>
                                  {item?.value?.totalAmount === 'NaN'
                                    ? 0
                                    : item?.value?.totalAmount}
                                </Text>
                                <Text style={styles.contentBottomOne}>
                                  {moment(item?.value?.createdAt).format(
                                    'DD MMM YYYY',
                                  )}
                                </Text>
                                <Text
                                  style={
                                    item?.value?.balanceAmount > 0 ||
                                    item?.value?.balanceAmount === 'NaN'
                                      ? styles.statusStyle1
                                      : styles.statusStyle2
                                  }>
                                  {item?.value?.balanceAmount > 0
                                    ? 'Partly Paid'
                                    : item?.value?.balanceAmount === 'NaN'
                                    ? 'Amount yet to be Paid'
                                    : 'Fully Paid'}
                                </Text>
                              </View>
                            </View>
                          </TouchableOpacity>
                          <View
                            style={{
                              padding: 10,
                              paddingRight: 20,
                              backgroundColor: '#dddddd',
                              borderBottomLeftRadius: 10,
                              borderBottomRightRadius: 10,
                            }}>
                            <TouchableOpacity
                              style={{alignItems: 'flex-end'}}
                              onPress={() =>
                                props.navigation.navigate('payment_report', {
                                  paymentDetails: item?.value,
                                })
                              }>
                              <Text
                                style={{
                                  color: 'blue',
                                  textDecorationLine: 'underline',
                                }}>
                                {`View Reports ->`}
                              </Text>
                            </TouchableOpacity>
                          </View>
                        </Card>
                      </View>
                    );
                  }}
                />
              ) : (
                <View style={styles.noContentView}>
                  <Text style={styles.noCOntentText}>
                    Billings Yet To Be Created...!
                  </Text>
                </View>
              )}
            </View>
          ) : (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text>No Permission!</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#efe9f7',
  },
  ContainerExplore: {height: '88%', flex: 1, paddingTop: 15},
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
    width: '100%',
    alignItems: 'center',
  },

  editSectionStyle: {
    width: '100%',
    borderRadius: 5,
  },
  editButton: {
    backgroundColor: '#0D59A9',
    width: 150,
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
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
  contentBottom: {padding: 5, flexDirection: 'column'},
  contentBottomOne: {color: 'black', padding: 5},
  contentText: {color: 'black', fontWeight: 'bold', padding: 5},
  mainContent: {flexDirection: 'row'},
  colonStyle: {padding: 5, fontWeight: 'bold', paddingLeft: 0},
  statusStyle1: {color: 'red', padding: 5, fontWeight: 'bold'},
  statusStyle2: {color: 'green', padding: 5, fontWeight: 'bold'},
  technicianCard: {
    width: '90%',
    borderRadius: 10,
    margin: 5,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 2,
  },
  technicianCardTouchable: {flex: 1, borderRadius: 10},
  modalViewAudio: {
    width: 300,
    // height: 200,
    backgroundColor: 'white',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: '#dfe0e2',
    padding: 30,
  },
  centeredViewAudio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
  },
});
