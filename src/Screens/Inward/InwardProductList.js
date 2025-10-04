import React, {useState, useEffect, useRef} from 'react';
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
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Modal} from 'react-native';

export default function InwardProductList({navigation, route}) {
  const flatListRef = useRef(null);

  const [productData, setProductData] = useState([]);
  const [inwardProductData, setInwardProductData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [dataAccess, setDataAccess] = useState('');
  const [userRole, setUserRole] = useState('');
  const [blinkedIndex, setBlinkedIndex] = useState(null);
  const [findIndex, setFindIndex] = useState();
  const [findId, setFindId] = useState();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState();

  const isFocused = useIsFocused();

  const getInwardProductList = () => {
    Api.get('/api/v1/inward/product/list').then(res => {
      const productData = res.data.data;
      setProductData(productData);
      setInwardProductData(productData);
      setIsLoading(false);
      setRefreshing(false);
      setSearchValue('');
    });
  };

  const searchFilterFunction = text => {
    const newData = inwardProductData.filter(item => {
      const itemData = `${item?.productName.toUpperCase()}`;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setProductData(newData);
  };

  const deleteProduct = () => {
    Api.delete(`/api/v1/inward/product/delete/product/${deleteId}`)
      .then(res => {
        if (res?.status === 201) {
          alert('Deleted Successfully!');
          setOpenDeleteModal(false);
          getInwardProductList();
        }
      })
      .catch(error => {
        if (error.response && error.response.status >= 400) {
          let errorMessage;
          const errorRequest = error.response.request;
          if (errorRequest && errorRequest.response) {
            errorMessage = JSON.parse(errorRequest.response).message;
            setOpenDeleteModal(false);
            alert(errorMessage);
          }
        }
      });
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
    getInwardProductList();

    if (isFocused) {
      if (findIndex === route?.params?.index) {
        setIsLoading(true);
      }
      fetchData();
      setSearchValue('');
      getInwardProductList();
    }
    // return () => {
    //   setIsLoading(true);
    // };
  }, [isFocused]);

  useEffect(() => {
    async function handleData() {
      try {
        const trackIndex = route?.params?.index;
        const indexToBlink = productData.findIndex(
          item => item.id === route?.params?.proId,
        );
        if (trackIndex !== undefined) {
          const totalDuration = 6000; // 6 seconds
          const blinkDuration = totalDuration / 5; // 5 blinks

          // Blink the data 5 times
          for (let i = 0; i < 6; i++) {
            // Set the index to trigger the blink effect

            setBlinkedIndex(indexToBlink);
            // Wait for 500 milliseconds (adjust the duration as needed)
            await new Promise(resolve => setTimeout(resolve, blinkDuration));

            // Reset the index to stop the blink effect
            setBlinkedIndex(null);

            // Wait for another 600 milliseconds before the next blink
            await new Promise(resolve => setTimeout(resolve, 600));
          }
        }
      } catch (err) {
        console.log('err', err);
      }
    }
    if (isFocused) {
      if (findIndex === route?.params?.index) {
        handleData();
      }
    }
  }, [isFocused, route]);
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
                  onPress={() => navigation.navigate('create_product_inward')}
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
          dataAccess[0]?.inwardView ||
          dataAccess[0]?.inwardEdit ||
          dataAccess[0]?.inwardDelete ? (
            <View style={{flex: 1}}>
              <View style={styles.ContainerExplore}>
                <KeyboardAvoidingView enabled>
                  {productData?.length > 0 ? (
                    <FlatList
                      refreshControl={
                        <RefreshControl
                          refreshing={refreshing}
                          onRefresh={() => {
                            setRefreshing(true);
                            getInwardProductList();
                          }}
                          colors={['#0D59A9']}
                          progressBackgroundColor="#fff"
                        />
                      }
                      ref={flatListRef}
                      data={productData}
                      keyExtractor={item => item.id}
                      onLayout={() => {
                        if (route?.params) {
                          const findIndex = productData.findIndex(item =>
                            findId
                              ? findId === route?.params?.proId
                                ? item.id === route?.params?.proId
                                : item.id === findId
                              : 0,
                          );
                          const index = findIndex < 0 ? 0 : findIndex;
                          if (flatListRef.current && index !== undefined) {
                            flatListRef.current.scrollToIndex({
                              index,
                              animated: true,
                            });
                          } else {
                            console.log(
                              'FlatListRef is null or index is undefined.',
                            );
                          }
                        }
                      }}
                      getItemLayout={(data, index) => ({
                        length: 110,
                        offset: 110 * index,
                        index,
                      })}
                      renderItem={item => {
                        const isBlinking = item.index === blinkedIndex;
                        return (
                          <View style={styles.cardAlign}>
                            <TouchableOpacity
                              onPress={() => {
                                if (
                                  userRole === 'super_admin' ||
                                  dataAccess[0]?.inwardEdit
                                ) {
                                  setFindIndex(item.index);
                                  setFindId(item.item.id);
                                  navigation.navigate('edit_inward_product', {
                                    product: item?.item,
                                    index: item.index,
                                  });
                                }
                              }}
                              pre
                              onLongPress={() => {
                                setOpenDeleteModal(true);
                                setDeleteId(item?.item?.id);
                              }}
                              style={{
                                width: '100%',
                                height: '100%',
                                alignItems: 'center',
                                justifyContent: 'center',
                                alignContent: 'center',
                                borderRadius: 5,
                                backgroundColor: isBlinking
                                  ? '#0D59A9'
                                  : '#fff',
                              }}>
                              <View
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  padding: 5,
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                }}>
                                <View style={{width: '50%'}}>
                                  <Image
                                    source={
                                      item?.item?.imageUrl[0]
                                        ? {uri: item?.item?.imageUrl[0]}
                                        : require('../../Images/NoImg.png')
                                    }
                                    style={styles.imageView}
                                  />
                                </View>
                                <View
                                  style={{
                                    width: '50%',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}>
                                  <Text
                                    style={[
                                      styles.CardText,
                                      isBlinking && {color: '#fff'},
                                    ]}>
                                    {item?.item?.productName}
                                  </Text>
                                </View>
                              </View>
                            </TouchableOpacity>
                          </View>
                        );
                      }}
                      onEndReachedThreshold={1}
                    />
                  ) : (
                    <View style={styles.noContentView}>
                      <Text style={styles.noCOntentText}>
                        Inward Products Yet To Be Created...!
                      </Text>
                    </View>
                  )}
                </KeyboardAvoidingView>
              </View>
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
      <Modal animationType="fade" transparent={true} visible={openDeleteModal}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={{color: 'black', fontSize: 18, fontWeight: 'bold'}}>
              Are you sure want to Delete ?
            </Text>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'gray',
                  borderRadius: 10,
                  margin: 30,
                  marginRight: 10,
                }}
                onPress={() => {
                  setOpenDeleteModal(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#D22B2B',
                  borderRadius: 10,
                  margin: 30,
                  marginLeft: 10,
                }}
                onPress={() => {
                  deleteProduct();
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    flex: 1,
    padding: 10,
    paddingTop: 5,
    paddingBottom: 0,
  },
  topMain: {
    padding: 20,
    paddingTop: 15,
    height: 120,
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
    marginBottom: 10,
  },
  CardText: {
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardAlign: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 100,
    margin: 10,
    marginTop: 0,
    borderRadius: 5,
    elevation: 3,
    backgroundColor: '#fff',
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
  imageView: {
    width: '80%',
    height: '100%',
    borderRadius: 5,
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
