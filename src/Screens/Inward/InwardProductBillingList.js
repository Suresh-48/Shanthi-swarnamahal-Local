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
import moment from 'moment';

export default function InwardProductBillingList(props) {
  // const [productDetail, setProducDetail] = useState(props.route.params.product);
  const [productBillingData, setProductBillingData] = useState([]);
  const [billingData, setBillingData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const isFocused = useIsFocused();

  useEffect(() => {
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
    <View style={styles.mainBody}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={{flex: 1}}>
          <View style={styles.topMain}>
            <View style={styles.editSectionStyle}>
              <TouchableOpacity
                onPress={() =>
                  props.navigation.navigate('inward_billing_tab_root')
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
          <ScrollView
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
                            borderRadius: 5,
                          }}>
                          <View style={styles.mainContent}>
                            <View style={styles.contentBottom}>
                              <Text style={styles.contentText}>
                                Dealer Name
                              </Text>
                              <Text style={styles.contentText}>Amount</Text>
                              <Text style={styles.contentText}>Date</Text>
                              <Text style={styles.contentText}>Status</Text>
                            </View>
                            <View style={{padding: 5}}>
                              <Text style={styles.colonStyle}> :</Text>
                              <Text style={styles.colonStyle}> :</Text>
                              <Text style={styles.colonStyle}> :</Text>
                              <Text style={styles.colonStyle}> :</Text>
                            </View>
                            <View style={styles.contentBottom}>
                              <Text style={styles.contentBottomOne}>
                                {item?.value?.dealerId?.agencyName}
                              </Text>
                              <Text style={styles.contentBottomOne}>
                                {item?.value?.totalAmount}
                              </Text>
                              <Text style={styles.contentBottomOne}>
                                {moment(item?.value?.createdAt).format(
                                  'DD MMM YYYY',
                                )}
                              </Text>
                              <Text
                                style={
                                  item?.value?.isPaid === false
                                    ? styles.statusStyle1
                                    : styles.statusStyle2
                                }>
                                {item?.value?.isPaid === false
                                  ? 'Pending'
                                  : 'Paid'}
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
          </ScrollView>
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
  ContainerExplore: {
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
    elevation: 3,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
    marginBottom: 0,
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
});
