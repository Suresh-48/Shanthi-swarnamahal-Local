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

function SocialMediaList(props) {
  const [isLoading, setIsLoading] = useState(true);
  const [dataAccess, setDataAccess] = useState('');
  const [userRole, setUserRole] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [socialMediaData, setSocialMediaData] = useState([]);
  const [socialMediaSearchData, setSocialMediaSearchData] = useState([]);
  const [limit, setLimit] = useState(10);
  const [socialMediaLength, setSocialMediaLength] = useState('');
  const [loadMore, setLoadMore] = useState(false);

  const isFocused = useIsFocused();

  // const searchFilterFunction = text => {
  //   const newData = socialMediaSearchData.filter(item => {
  //     const itemData = `${item?.name?.toUpperCase()}
  //     ${item?.phoneNumber?.toUpperCase()}`;
  //     const textData = text.toUpperCase();
  //     return itemData.indexOf(textData) > -1;
  //   });
  //   setSocialMediaData(newData);
  // };

  const searchFilterFunction = text => {
    const newData = socialMediaSearchData.filter(item => {
      const name = item?.name?.toUpperCase() || ''; // Ensure name is a string
      const phoneNumber = (item?.phoneNumber || '').toString().toUpperCase(); // Ensure phoneNumber is a string

      const itemData = `${name} ${phoneNumber}`;
      const textData = text.toUpperCase();
      return itemData.indexOf(textData) > -1;
    });
    setSocialMediaData(newData);
  };

  const getAllSocialMedia = () => {
    Api.get('/api/v1/socialmedia/getAll', {
      params: {
        limit: limit,
      },
    }).then(res => {
      const data = res?.data?.data;
      const socialMediaLength = res?.data?.socialMediaLength;
      setSocialMediaLength(socialMediaLength);
      setSocialMediaData(data);
      setSocialMediaSearchData(data);
      setIsLoading(false);
      setRefreshing(false);
    });
  };

  //load more
  const renderLoader = () => {
    return (
      <View style={{alignItems: 'center', marginVertical: 15}}>
        {socialMediaData?.length < 10
          ? null
          : loadMore === true && (
              <ActivityIndicator size={38} color={'#0D59A9'} />
            )}
      </View>
    );
  };

  const getLoader = () => {
    if (!searchValue) {
      if (socialMediaLength === socialMediaData.length) {
        setLoadMore(false);
      } else {
        setLimit(prevLimit => prevLimit + 10);
        setLoadMore(true);
        Api.get('/api/v1/socialmedia/getAll', {
          params: {
            limit: limit,
          },
        }).then(res => {
          const data = res?.data?.data;
          setSocialMediaData(data);
          setSocialMediaSearchData(data);
          setIsLoading(false);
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
      getAllSocialMedia();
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
            {userRole === 'super_admin' || dataAccess[0]?.socialMediaCreate ? (
              <View style={styles.editSectionStyle}>
                <TouchableOpacity
                  onPress={() =>
                    props.navigation.navigate('socialmedia_create')
                  }
                  style={styles.editButton}>
                  <Text style={styles.createButtonText}>Create</Text>
                </TouchableOpacity>
              </View>
            ) : null}

            {userRole === 'super_admin' ||
            dataAccess[0]?.socialMediaView ||
            dataAccess[0]?.socialMediaEdit ? (
              <View style={styles.topSec}>
                <IconUser name="search" size={18} color={'#0D59A9'} />
                <TextInput
                  placeholder="Search ..."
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
          {userRole === 'super_admin' || dataAccess[0]?.socialMediaView ? (
            <View style={styles.containerView}>
              {socialMediaData?.length > 0 ? (
                <FlatList
                  data={socialMediaData}
                  keyExtractor={(item, index) => {
                    index.toString();
                  }}
                  refreshControl={
                    <RefreshControl
                      refreshing={refreshing}
                      onRefresh={() => {
                        setRefreshing(true);
                        getAllSocialMedia();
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
                                dataAccess[0]?.socialMediaEdit
                              ) {
                                props.navigation.navigate('socialmedia_edit', {
                                  id: item?.item?.id,
                                });
                              }
                            }}>
                            <View style={styles.cardRight}>
                              <Text
                                style={styles.productStyle}
                                numberOfLines={1}>
                                Name
                              </Text>
                              <Text style={styles.colonStyle} numberOfLines={1}>
                                :
                              </Text>
                              <Text
                                style={styles.productNameStyle}
                                numberOfLines={1}>
                                {item?.item?.name}
                              </Text>
                            </View>
                            <View style={styles.cardRight}>
                              <Text
                                style={styles.productStyle}
                                numberOfLines={1}>
                                Phone Number
                              </Text>
                              <Text style={styles.colonStyle} numberOfLines={1}>
                                :
                              </Text>
                              <Text
                                style={styles.productNameStyle}
                                numberOfLines={1}>
                                {item?.item?.phoneNumber}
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
                    Social Media Promotion Yet To Be Created...!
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
              <Text>No Permission</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

export default SocialMediaList;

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
});
