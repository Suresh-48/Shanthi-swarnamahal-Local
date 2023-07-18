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

  const isFocused = useIsFocused();

  const getInwardProductData = () => {
    Api.get('/api/v1/outward/product/list').then(res => {
      const employeeData = res?.data?.data;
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
      setLimit(limit + 10);
      setLoadMore(true);
      setTimeout(() => {
        setLoadMore(false);
      }, 2000);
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
            dataAccess[0]?.outwardEdit ? (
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
          {userRole === 'super_admin' || dataAccess[0]?.outwardView ? (
            <View style={styles.containerView}>
              {employeeData?.length > 0 ? (
                <FlatList
                  data={employeeData.slice(0, limit)}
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
                              if (
                                userRole === 'super_admin' ||
                                dataAccess[0]?.outwardEdit
                              ) {
                                navigation.navigate('outward_product_report', {
                                  state: item?.item,
                                  quantity: item?.item,
                                });
                              }
                            }}>
                            <View style={styles.cardRight}>
                              <Text
                                style={styles.productStyle}
                                numberOfLines={1}>
                                Product
                              </Text>
                              <Text style={styles.colonStyle} numberOfLines={1}>
                                :
                              </Text>
                              <Text
                                style={styles.productNameStyle}
                                numberOfLines={1}>
                                {item?.item?.productName}
                              </Text>
                            </View>
                            <View style={styles.cardRight}>
                              <Text
                                style={styles.productStyle}
                                numberOfLines={1}>
                                Total Quantity
                              </Text>
                              <Text style={styles.colonStyle} numberOfLines={1}>
                                :
                              </Text>
                              <Text
                                style={styles.productNameStyle}
                                numberOfLines={1}>
                                {item?.item?.totalQty}
                              </Text>
                            </View>
                            <View style={styles.cardRight}>
                              <Text
                                style={styles.productStyle}
                                numberOfLines={1}>
                                Available Quantity
                              </Text>
                              <Text style={styles.colonStyle} numberOfLines={1}>
                                :
                              </Text>
                              <Text
                                style={styles.productNameStyle}
                                numberOfLines={1}>
                                {item?.item?.availableQty}
                              </Text>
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
          ) : null}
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
    marginTop: 5,
  },
  cardContent: {
    width: '100%',
    alignItems: 'center',
  },
  productStyle: {
    width: '41%',
  },
  colonStyle: {width: '9%', fontWeight: 'bold'},
  productNameStyle: {
    fontWeight: 'bold',
    width: '50%',
  },
  technicianCardTouchable: {flex: 1, borderRadius: 10},
  cardRight: {
    flexDirection: 'row',
    padding: 20,
    paddingRight: 10,
    paddingBottom: 5,
    paddingTop: 5,
    width: '100%',
    overflow: 'hidden',
    alignItems: 'center',
  },
  empName: {
    flexDirection: 'row',
    width: '100%',
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    paddingLeft: 30,
  },
  empText: {
    fontWeight: 'bold',
    fontSize: 15,
    color: 'black',
  },
  empNameText: {
    fontSize: 15,
    paddingLeft: 9,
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
