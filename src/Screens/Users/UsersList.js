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
import IconUser from 'react-native-vector-icons/FontAwesome5';
import {Card} from 'react-native-paper';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

function UsersList({navigation}) {
  const [usersData, setUsersData] = useState([]);
  const [empData, setEmpData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadMore, setLoadMore] = useState(false);
  const [limit, setLimit] = useState(10);
  const [userRole, setUserRole] = useState('');
  const [dataAccess, setDataAccess] = useState('');
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState('');

  const isFocused = useIsFocused();

  const searchFilterFunction = text => {
    const newData = empData.filter(item => {
      const itemData = `${item.userId.name.toUpperCase()} ${item.userId.phone.toUpperCase()} ${item.userId.empId.toUpperCase()}`;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setUsersData(newData);
  };

  //load more
  const renderLoader = () => {
    return (
      <View style={{alignItems: 'center', marginVertical: 15}}>
        {usersData?.length < 10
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

  const getUsersData = () => {
    Api.get('api/v1/specialUser/permission/details').then(res => {
      const data = res?.data?.getAllDetails;
      setUsersData(data);
      setEmpData(data);
      setIsLoading(false);
      setRefreshing(false);
    });
  };

  const deleteUser = () => {
    setOpenDeleteModal(false);
    setIsLoading(true);
    Api.delete(`/api/v1/specialUser/permission/get/${deleteId}`).then(res => {
      setIsLoading(false);
      getUsersData();
      alert('Deleted');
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
    fetchData();
    if (isFocused) {
      getUsersData();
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
          {userRole === 'super_admin' ||
          dataAccess[0]?.usersCreate ||
          dataAccess[0]?.usersView ||
          dataAccess[0]?.usersDelete ? (
            <View style={styles.topMain}>
              <View style={styles.editSectionStyle}>
                {userRole === 'super_admin' || dataAccess[0]?.usersCreate ? (
                  <TouchableOpacity
                    onPress={() => navigation.navigate('users_create_screen')}
                    style={styles.editButton}>
                    <Text style={styles.createButtonText}>Create</Text>
                  </TouchableOpacity>
                ) : null}
              </View>
              {userRole === 'super_admin' ||
              dataAccess[0]?.usersView ||
              dataAccess[0]?.usersDelete ? (
                <View style={styles.topSec}>
                  <IconUser name="search" size={18} color={'#0D59A9'} />
                  <TextInput
                    placeholder="Search Users..."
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
          ) : null}
          {userRole === 'super_admin' ||
          dataAccess[0]?.usersView ||
          dataAccess[0]?.usersEdit ||
          dataAccess[0]?.usersDelete ? (
            <View style={styles.containerView}>
              {usersData?.length > 0 ? (
                <FlatList
                  data={usersData.slice(0, limit)}
                  keyExtractor={(item, index) => {
                    index.toString();
                  }}
                  refreshControl={
                    <RefreshControl
                      refreshing={refreshing}
                      onRefresh={() => {
                        setRefreshing(true);
                        getUsersData();
                      }}
                    />
                  }
                  renderItem={item => {
                    return (
                      <View style={styles.cardContent}>
                        <Card style={styles.technicianCard} elevation={5}>
                          <TouchableOpacity
                            style={styles.technicianCardTouchable}
                            onPress={() => {
                              if (
                                userRole === 'super_admin' ||
                                dataAccess[0]?.usersEdit
                              ) {
                                navigation.navigate('users_edit_screen', {
                                  usersDetails: item?.item,
                                });
                              }
                            }}
                            onLongPress={() => {
                              if (
                                userRole === 'super_admin' ||
                                dataAccess[0]?.usersDelete
                              ) {
                                setDeleteId(item?.item?.id);
                                setOpenDeleteModal(true);
                              }
                            }}>
                            <View style={styles.imageStyle}>
                              <Image
                                style={styles.cardImage}
                                source={
                                  item?.item?.userId?.imageUrl
                                    ? {uri: item?.item?.userId?.imageUrl}
                                    : require('../../Images/NoImg.png')
                                }
                              />
                            </View>
                            <View style={styles.cardRight}>
                              <Text
                                style={styles.technicianDetails}
                                numberOfLines={1}>
                                {item?.item?.userId?.name}
                              </Text>
                              <Text
                                style={styles.technicianDetails}
                                numberOfLines={1}>
                                {item?.item?.userId?.phone}
                              </Text>
                              {/* {item?.item?.userSpecialPermission?.map(item => (
                                <View
                                  style={{
                                    width: '100%',
                                    flexDirection: 'row',
                                  }}>
                                  <Text>CRM </Text>
                                  <Text> : </Text>
                                  <Text
                                    style={{
                                      fontWeight: 'bold',
                                      color: item?.CRM ? 'green' : 'red',
                                      paddingLeft: 5,
                                    }}>
                                    {item?.CRM ? 'Yes' : 'No'}
                                  </Text>
                                </View>
                              ))} */}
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
                  <Text style={styles.noCOntentText}>No Records Found!</Text>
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
                  deleteUser();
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

export default UsersList;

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
    height: 80,
    borderRadius: 10,
    margin: 5,
    marginLeft: 0,
    marginRight: 0,
  },
  cardContent: {
    width: '100%',
    alignItems: 'center',
  },
  technicianCardTouchable: {flex: 1, flexDirection: 'row', borderRadius: 10},
  cardImage: {
    width: '97%',
    height: '97%',
    borderRadius: 10,
  },
  cardRight: {
    paddingLeft: 25,
    width: '60%',
    overflow: 'hidden',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  technicianDetails: {
    paddingTop: 0,
    paddingBottom: 5,
    width: '100%',
    fontSize: 15,
    color: 'black',
  },
  imageStyle: {
    width: '40%',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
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
