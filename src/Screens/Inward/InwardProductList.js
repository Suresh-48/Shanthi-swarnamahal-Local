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
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function InwardProductList({navigation}) {
  const [productData, setProductData] = useState([]);
  const [inwardProductData, setInwardProductData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [dataAccess, setDataAccess] = useState('');
  const [userRole, setUserRole] = useState('');

  const isFocused = useIsFocused();

  const getInwardProductList = () => {
    Api.get('/api/v1/inward/product/list').then(res => {
      setProductData(res.data.data);
      setInwardProductData(res.data.data);
      setIsLoading(false);
      setRefreshing(false);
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

  let productListData = productData?.map(list => {
    return {key: list?.productId?.productName, value: list?.productId};
  });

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
      getInwardProductList();
    }
    return () => {
      setIsLoading(true);
    };
  }, [isFocused]);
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
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.scrollStyle}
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
              }>
              <View style={styles.ContainerExplore}>
                <KeyboardAvoidingView enabled>
                  {productData?.length > 0 ? (
                    <FlatList
                      data={productData}
                      renderItem={({item}) => (
                        <View style={styles.cardAlign}>
                          <TouchableOpacity
                            onPress={() => {
                              if (
                                userRole === 'super_admin' ||
                                dataAccess[0]?.inwardEdit
                              ) {
                                navigation.navigate('edit_inward_product', {
                                  product: item,
                                });
                              }
                            }}
                            style={{
                              width: '100%',
                              height: '100%',
                              alignItems: 'center',
                              justifyContent: 'center',
                              alignContent: 'center',
                              borderRadius: 5,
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
                                    item?.imageUrl[0]
                                      ? {uri: item?.imageUrl[0]}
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
                                <Text style={styles.CardText}>
                                  {item?.productName}
                                </Text>
                              </View>
                            </View>
                            {/* <Image
                              source={{uri: item?.imageUrl[0]}}
                              style={styles.imageView}
                            />

                            <View
                              style={{
                                justifyContent: 'center',
                                alignItems: 'center',
                              }}>
                              <Text style={styles.CardText}>
                                {item?.productName}
                              </Text>
                            </View> */}
                          </TouchableOpacity>
                        </View>
                      )}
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
            </ScrollView>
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
  scrollStyle: {
    justifyContent: 'center',
    alignContent: 'center',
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
});
