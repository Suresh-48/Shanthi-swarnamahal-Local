import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Modal,
} from 'react-native';
import {Card} from 'react-native-paper';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import AsyncStorage from '@react-native-async-storage/async-storage';

function ProductOutwardList({navigation}) {
  const [employeeData, setEmployeeData] = useState([]);
  const [empData, setEmpData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadMore, setLoadMore] = useState(false);
  const [limit, setLimit] = useState(10);
  const [userRole, setUserRole] = useState('');
  const [dataAccess, setDataAccess] = useState('');
  const [productLength, setProductLength] = useState('');

  const isFocused = useIsFocused();

  const getInwardProductData = () => {
    Api.get('/api/v1/outward/product/list', {
      params: {
        limit: limit,
      },
    }).then(res => {
      const employeeData = res?.data?.data;
      setProductLength(res?.data?.userLength);
      setEmployeeData(employeeData);
      setIsLoading(false);
      setEmpData(employeeData);
      setRefreshing(false);
    });
  };
  const searchFilterFunction = text => {
    const newData = empData.filter(item => {
      const itemData = `${item?.productName.toUpperCase()}`;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setEmployeeData(newData);
  };

  //load more
  const renderLoader = () => {
    return (
      <View style={{alignItems: 'center', marginVertical: 15}}>
        {employeeData?.length < 10
          ? null
          : loadMore === true && (
              <ActivityIndicator size={38} color={'#0D59A9'} />
            )}
      </View>
    );
  };

  const getLoader = () => {
    if (!searchValue) {
      if (productLength === employeeData.length) {
        setLoadMore(false);
      } else {
        setLimit(prevLimit => prevLimit + 10);
        setLoadMore(true);
        Api.get('/api/v1/outward/product/list', {
          params: {
            limit: limit,
          },
        }).then(res => {
          const employeeData = res?.data?.data;
          setEmployeeData(employeeData);
          setIsLoading(false);
          setEmpData(employeeData);
          setRefreshing(false);
        });
      }
    }
  };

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
      getInwardProductData();
    }
    return () => {
      setIsLoading(true);
    };
  }, [isFocused]);

  useEffect(() => {
    if (isFocused) {
      getInwardProductData();
    }
  }, [isFocused]);
  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={styles.bottomStyle}>
          <View style={styles.topMain}>
            {userRole === 'super_admin' || dataAccess[0]?.outwardCreate ? (
              <View style={styles.editSectionStyle}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('create_outward_product')}
                  style={styles.editButton}>
                  <Text style={styles.createButtonText}>Create</Text>
                </TouchableOpacity>
              </View>
            ) : null}

            {userRole === 'super_admin' ||
            dataAccess[0]?.outwardView ||
            dataAccess[0]?.outwardEdit ||
            dataAccess[0]?.outwardDelete ? (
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
            ) : null}
          </View>
          {userRole === 'super_admin' ||
          userRole === 'super_admin' ||
          dataAccess[0]?.outwardView ||
          dataAccess[0]?.outwardEdit ||
          dataAccess[0]?.outwardDelete ? (
            <View style={styles.containerView}>
              {employeeData?.length > 0 ? (
                <FlatList
                  data={employeeData}
                  keyExtractor={(item, index) => {
                    index.toString();
                  }}
                  refreshControl={
                    <RefreshControl
                      refreshing={refreshing}
                      onRefresh={() => {
                        setRefreshing(true);
                        getInwardProductData();
                      }}
                    />
                  }
                  renderItem={item => {
                    return (
                      <View style={styles.cardContent}>
                        <Card style={styles.technicianCard} elevation={3}>
                          <TouchableOpacity
                            style={styles.technicianCardTouchable}
                            onPress={() => {
                              navigation.navigate('outward_product_report', {
                                state: item?.item,
                                quantity: item?.item,
                              });
                            }}>
                            <View style={styles.cardRight}>
                              <View style={styles.imageStyle}>
                                <Image
                                  style={styles.cardImage}
                                  source={
                                    item?.item?.imageUrl
                                      ? {uri: item?.item?.imageUrl[0]}
                                      : require('../../Images/NoImg.png')
                                  }
                                />
                              </View>
                              <View style={{width: '70%'}}>
                                <View style={styles.cardTextContent}>
                                  <Text
                                    style={styles.productNameStyle}
                                    numberOfLines={1}>
                                    {item?.item?.productName}
                                  </Text>
                                </View>
                                <View style={styles.horizontalLine}></View>
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    width: '100%',
                                    justifyContent: 'center',
                                  }}>
                                  <View style={styles.cardTextContent}>
                                    <Text
                                      style={{
                                        textAlign: 'left',
                                        fontWeight: 'bold',
                                        paddingBottom: 5,
                                      }}>
                                      Opening
                                    </Text>
                                    <Text style={{}}>{item?.item?.dayOpeningBalance ? item?.item?.dayOpeningBalance : "-"}</Text>
                                  </View>
                                  <View style={styles.verticleLine}></View>

                                  <View style={styles.cardTextContent}>
                                    <Text
                                      style={{
                                        textAlign: 'left',
                                        fontWeight: 'bold',
                                        paddingBottom: 5,
                                      }}>
                                      Out 
                                    </Text>
                                    <Text style={{}}>{item?.item?.dayOutProduct ? item?.item?.dayOutProduct : "-"}</Text>
                                  </View>

                                  <View style={styles.verticleLine}></View>

                                  <View style={styles.cardTextContent}>
                                    <Text
                                      style={{
                                        textAlign: 'left',
                                        fontWeight: 'bold',
                                        paddingBottom: 5,
                                      }}>
                                      Closing
                                    </Text>
                                    <Text style={{}}>{item.item.dayClosingBalance ? 
                                    item.item.dayClosingBalance : 
                                    item?.item?.dayOpeningBalance ? item?.item?.dayOpeningBalance :"-" }</Text>
                                  </View>
                                </View>
                              </View>
                            </View>
                          </TouchableOpacity>
                        </Card>
                      </View>
                    );
                  }}
                  ListFooterComponent={renderLoader}
                  onEndReached={getLoader}
                  onEndReachedThreshold={1}
                />
              ) : (
                <View style={styles.noContentView}>
                  <Text style={styles.noCOntentText}>
                    Products Yet To Be Created...!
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

export default ProductOutwardList;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#efe9f7',
  },
  bottomStyle: {flex: 1},
  editSectionStyle: {
    width: '100%',
    borderRadius: 5,
  },
  containerView: {height: '88%', flex: 1, paddingTop: 15},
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
  technicianCard: {
    width: '90%',
    borderRadius: 10,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 15,
  },
  cardContent: {
    width: '100%',
    alignItems: 'center',
  },
  colonStyle: {width: '9%', fontWeight: 'bold'},
  productNameStyle: {
    fontWeight: 'bold',
    width: '100%',
    textAlign: 'center',
  },
  technicianCardTouchable: {flex: 1, borderRadius: 10},
  cardRight: {
    flexDirection: 'row',
    paddingLeft: 0,
    paddingRight: 10,
    paddingBottom: 5,
    paddingTop: 5,
    width: '100%',
    overflow: 'hidden',
    alignItems: 'center',
  },
  cardTextContent: {
    paddingBottom: 5,
    overflow: 'hidden',
    alignItems: 'center',
  },
  textStyle: {
    width: '90%',
    paddingLeft: 15,
  },
  topMain: {
    padding: 20,
    paddingTop: 15,
    height: 120,
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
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
  imageStyle: {
    width: '30%',
    alignItems: 'flex-start',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  cardImage: {
    width: 100,
    height: 80,
    borderRadius: 10,
    marginHorizontal: 5,
  },
  verticleLine: {
    height: '100%',
    width: 1,
    backgroundColor: '#909090',
    marginLeft: 20,
    marginRight: 20,
  },
  horizontalLine: {
    height: 1,
    width: '90%',
    backgroundColor: '#909090',
    marginLeft: 15,
    marginRight: 15,
    marginBottom: 5,
  },
});
