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

function ServicesList(props) {
  const [isLoading, setIsLoading] = useState(true);
  const [dataAccess, setDataAccess] = useState('');
  const [userRole, setUserRole] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [serviceData, setServiceData] = useState([]);
  const [serviceSearchData, setServiceSearchData] = useState([]);
  const [limit, setLimit] = useState(10);
  const [servicesLength, setServicesLength] = useState('');
  const [loadMore, setLoadMore] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState('');

  const isFocused = useIsFocused();

  const searchFilterFunction = text => {
    const newData = serviceSearchData.filter(item => {
      const itemData = `${item?.agencyId?.agencyName?.toUpperCase()}
      ${item?.technicianName?.toUpperCase()}
      ${item?.services?.toUpperCase()}
      `;
      const textData = text.toUpperCase();
      return itemData.indexOf(textData) > -1;
    });
    setServiceData(newData);
  };

  const getAllServices = () => {
    Api.get('/api/v1/services/getAll', {
      params: {
        limit: limit,
      },
    }).then(res => {
      const data = res?.data?.data;
      const servicesLength = res?.data?.servicesLength;
      setServicesLength(servicesLength);
      setServiceData(data);
      setServiceSearchData(data);
      setIsLoading(false);
      setRefreshing(false);
    });
  };

  //load more
  const renderLoader = () => {
    return (
      <View style={{alignItems: 'center', marginVertical: 15}}>
        {serviceData?.length < 10
          ? null
          : loadMore === true && (
              <ActivityIndicator size={38} color={'#0D59A9'} />
            )}
      </View>
    );
  };

  const getLoader = () => {
    if (!searchValue) {
      if (servicesLength === serviceData.length) {
        setLoadMore(false);
      } else {
        setLimit(prevLimit => prevLimit + 10);
        setLoadMore(true);
        Api.get('/api/v1/services/getAll', {
          params: {
            limit: limit,
          },
        }).then(res => {
          const data = res?.data?.data;
          setServiceData(data);
          setServiceSearchData(data);
          setIsLoading(false);
          setRefreshing(false);
        });
      }
    }
  };

  const deleteService = () => {
    const id = deleteId?.id;
    Api.delete(`/api/v1/services/delete/${id}`).then(res => {
      getAllServices();
      setOpenDeleteModal(false);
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
      getAllServices();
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
            {userRole === 'super_admin' ||
            dataAccess[0]?.servicesView ||
            dataAccess.servicesCreate ? (
              <View
                style={{
                  flexDirection: 'row',
                  width: '100%',
                  justifyContent: 'space-between',
                }}>
                {userRole === 'super_admin' || dataAccess[0]?.servicesView ? (
                  <View style={styles.editSectionStyle}>
                    <TouchableOpacity
                      onPress={() =>
                        props.navigation.navigate('dueDate_screen')
                      }
                      style={styles.editButton}>
                      <Text style={styles.createButtonText}>Due Date</Text>
                    </TouchableOpacity>
                  </View>
                ) : null}
                {userRole === 'super_admin' || dataAccess[0]?.servicesCreate ? (
                  <View style={styles.editSectionStyle}>
                    <TouchableOpacity
                      onPress={() =>
                        props.navigation.navigate('services_create')
                      }
                      style={styles.editButton}>
                      <Text style={styles.createButtonText}>Create</Text>
                    </TouchableOpacity>
                  </View>
                ) : null}
              </View>
            ) : null}

            {userRole === 'super_admin' ||
            dataAccess[0]?.servicesView ||
            dataAccess[0]?.servicesEdit ||
            dataAccess.servicesDelete ? (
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
          {userRole === 'super_admin' ||
          dataAccess[0]?.servicesView ||
          dataAccess[0]?.servicesEdit ||
          dataAccess[0]?.servicesDelete ? (
            <View style={styles.containerView}>
              {serviceData?.length > 0 ? (
                <FlatList
                  data={serviceData}
                  keyExtractor={(item, index) => {
                    index.toString();
                  }}
                  refreshControl={
                    <RefreshControl
                      refreshing={refreshing}
                      onRefresh={() => {
                        setRefreshing(true);
                        getAllServices();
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
                                dataAccess[0]?.servicesEdit
                              ) {
                                props.navigation.navigate('services_edit', {
                                  id: item?.item?.id,
                                });
                              }
                            }}
                            onLongPress={() => {
                              if (
                                userRole === 'super_admin' ||
                                dataAccess[0]?.servicesDelete
                              ) {
                                setDeleteId(item?.item);
                                setOpenDeleteModal(true);
                              }
                            }}>
                            <View style={styles.cardRight}>
                              <Text
                                style={styles.productStyle}
                                numberOfLines={1}>
                                Agency
                              </Text>
                              <Text style={styles.colonStyle} numberOfLines={1}>
                                :
                              </Text>
                              <Text
                                style={styles.productNameStyle}
                                numberOfLines={1}>
                                {item?.item?.agencyName}
                              </Text>
                            </View>
                            <View style={styles.cardRight}>
                              <Text
                                style={styles.productStyle}
                                numberOfLines={1}>
                                Technician
                              </Text>
                              <Text style={styles.colonStyle} numberOfLines={1}>
                                :
                              </Text>
                              <Text
                                style={styles.productNameStyle}
                                numberOfLines={1}>
                                {item?.item?.technicianName}
                              </Text>
                            </View>
                            <View style={styles.cardRight}>
                              <Text
                                style={styles.productStyle}
                                numberOfLines={1}>
                                Services
                              </Text>
                              <Text style={styles.colonStyle} numberOfLines={1}>
                                :
                              </Text>
                              <Text
                                style={styles.productNameStyle}
                                numberOfLines={1}>
                                {item?.item?.services}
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
                    Services Yet To Be Created...!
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
                  deleteService();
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

export default ServicesList;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#efe9f7',
  },
  bottomStyle: {flex: 1},
  editSectionStyle: {
    borderRadius: 5,
  },
  containerView: {height: '88%', flex: 1, paddingTop: 15},
  editButton: {
    backgroundColor: '#0D59A9',
    width: 150,
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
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
