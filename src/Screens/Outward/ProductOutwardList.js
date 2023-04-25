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

export default function ProductOutwardList({navigation}) {
  const [productData, setProductData] = useState([]);
  const [outwardProductData, setOutwardProductData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [dataAccess, setDataAccess] = useState('');

  const isFocused = useIsFocused();

  const getOutwardProductList = () => {
    Api.get('/api/v1/inward/product/list').then(res => {
      setProductData(res.data.data);
      setOutwardProductData(res.data.data);
      setIsLoading(false);
      setRefreshing(false);
    });
  };

  const searchFilterFunction = text => {
    const newData = outwardProductData.filter(item => {
      const itemData = `${item.productId?.productName.toUpperCase()}`;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setProductData(newData);
  };

  let productListData = productData?.map(list => {
    return {key: list?.productId.productName, value: list};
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
      getOutwardProductList();
    }
    return () => {
      setIsLoading(true);
    };
  }, [isFocused]);
  return (
    <View style={styles.mainBody}>
      {userRole === 'super_admin' ||
      dataAccess[0]?.outwardView  ||
      dataAccess[0]?.outwardEdit ? (
        <View style={{flex: 1, justifyContent: 'center'}}>
          {isLoading ? (
            <ActivityIndicator size={38} color={'#0D59A9'} />
          ) : (
            <View style={{flex: 1}}>
              <View style={styles.topMain}>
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
                      getOutwardProductList();
                    }}
                    colors={['#0D59A9']}
                    progressBackgroundColor="#fff"
                  />
                }>
                <View style={styles.ContainerExplore}>
                  <KeyboardAvoidingView enabled>
                    {productListData?.length > 0 ? (
                      <FlatList
                        data={productListData}
                        renderItem={({item}) => (
                          <View style={styles.cardAlign}>
                            <TouchableOpacity
                              onPress={() => {
                                if (
                                  userRole === 'super_admin' ||
                                  dataAccess[0].outwardEdit
                                ) {
                                  navigation.navigate(
                                    'create_outward_product',
                                    {
                                      product: item.value,
                                    },
                                  );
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
                              <Image
                                source={{uri: item.value.productId.imageUrl}}
                                style={styles.imageView}
                              />

                              <View
                                style={{
                                  position: 'absolute',
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                }}>
                                <Text style={styles.CardText}>
                                  {' '}
                                  {item.key}{' '}
                                </Text>
                              </View>
                            </TouchableOpacity>
                          </View>
                        )}
                      />
                    ) : (
                      <View style={styles.noContentView}>
                        <Text style={styles.noCOntentText}>
                          Outward Products Yet To Be Created...!
                        </Text>
                      </View>
                    )}
                  </KeyboardAvoidingView>
                </View>
              </ScrollView>
            </View>
          )}
        </View>
      ) : null}
    </View>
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
    paddingBottom: 0,
  },
  scrollStyle: {
    justifyContent: 'center',
    alignContent: 'center',
  },
  CardText: {
    color: 'black',
    padding: 5,
    fontSize: 20,
    fontWeight: 'bold',
  },
  cardAlign: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 190,
    margin: 10,
    borderRadius: 5,
  },
  topMain: {
    padding: 20,
    paddingBottom: 0,
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
  },
  imageView: {
    width: '100%',
    height: '100%',
    borderRadius: 5,
    opacity: 0.4,
  },
  topSec: {
    backgroundColor: 'white',
    width: '100%',
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    height: 45,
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
