import React, {useEffect, useRef, useState} from 'react';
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
import {CommonActions, useIsFocused} from '@react-navigation/native';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function EmployeeList({navigation, route}) {
  const flatListRef = useRef(null);

  const [employeeData, setEmployeeData] = useState([]);
  const [empData, setEmpData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [dataAccess, setDataAccess] = useState('');
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState('');
  const [blinkedIndex, setBlinkedIndex] = useState(null);
  const [findIndex, setFindIndex] = useState();
  const [findId, setFindId] = useState();

  const isFocused = useIsFocused();

  const getEmployeeData = async values => {
    const userRole = await AsyncStorage.getItem('role');
    Api.get(`api/v1/user/employee/list`, {
      params: {
        role: userRole,
      },
    }).then(res => {
      const employeeData = res?.data?.userData;
      // Sort the employeeData array alphabetically based on the 'name' property
      const sortedEmployeeData = employeeData.sort((a, b) =>
        a.name.localeCompare(b.name),
      );
      setEmployeeData(sortedEmployeeData);
      setEmpData(sortedEmployeeData);
      setIsLoading(false);
      setRefreshing(false);
      setSearchValue('');
    });
  };

  const searchFilterFunction = text => {
    const newData = empData.filter(item => {
      const itemData = `${item.name.toUpperCase()}
       ${item.phone.toUpperCase()}`;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setEmployeeData(newData);
  };

  const deleteUser = () => {
    setOpenDeleteModal(false);
    setIsLoading(true);
    const id = deleteId?.id;
    Api.delete(`/api/v1/user/${id}`).then(res => {
      getEmployeeData();
      setIsLoading(false);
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
    getEmployeeData();

    if (isFocused) {
      if (findIndex === route?.params?.index) {
        setIsLoading(true);
      }
      fetchData();
      setSearchValue('');
      getEmployeeData();
    }
  }, [isFocused]);

    useEffect(() => {
      async function handleData() {
        try {
          const trackIndex = route?.params?.index;
          const indexToBlink = employeeData.findIndex(
            item => item.id === route?.params?.empId,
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

  const isPermission =
    userRole === 'super_admin' ||
    dataAccess[0]?.empView ||
    dataAccess[0]?.empCreate ||
    dataAccess[0]?.empEdit ||
    dataAccess[0]?.empDelete ||
    dataAccess[0]?.empBankDetailsView ||
    dataAccess[0]?.empBankDetailsCreate ||
    dataAccess[0]?.empBankDetailsEdit ||
    dataAccess[0]?.empAttachmentsView ||
    dataAccess[0]?.empAttachmentsCreate ||
    dataAccess[0]?.empAttachmentsDelete
      ? true
      : false;

  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={styles.bottomStyle}>
          {isPermission ? (
            <View style={styles.topMain}>
              {userRole === 'super_admin' || dataAccess[0]?.empCreate ? (
                <View style={styles.editSectionStyle}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('create_employee')}
                    style={styles.editButton}>
                    <Text style={styles.createButtonText}>Create</Text>
                  </TouchableOpacity>
                </View>
              ) : null}

              {isPermission ? (
                <View style={styles.topSec}>
                  <IconUser name="search" size={18} color={'#0D59A9'} />
                  <TextInput
                    placeholder="Search Employee..."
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

          {isPermission ? (
            <View style={styles.containerView}>
              {employeeData?.length > 0 ? (
                <FlatList
                  ref={flatListRef}
                  data={employeeData}
                  keyExtractor={item => item.id}
                  refreshControl={
                    <RefreshControl
                      refreshing={refreshing}
                      onRefresh={() => {
                        setRefreshing(true);
                        getEmployeeData();
                      }}
                    />
                  }
                  onLayout={() => {
                    if (route?.params) {
                      const findIndex = employeeData.findIndex(item =>
                        findId
                          ? findId === route?.params?.empId
                            ? item.id === route?.params?.empId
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
                    length: 90,
                    offset: 90 * index,
                    index,
                  })}
                  renderItem={item => {
                    const isBlinking = item.index === blinkedIndex;
                    return (
                      <View style={styles.cardContent}>
                        <Card style={styles.technicianCard} elevation={3}>
                          <TouchableOpacity
                            style={[
                              styles.technicianCardTouchable,
                              isBlinking && {backgroundColor: '#0D59A9'},
                            ]}
                            onPress={() => {
                              if (isPermission) {
                                setFindIndex(item.index);
                                setFindId(item.item.id);
                                navigation.navigate('edit_employee_tab_root', {
                                  employeeDetails: item?.item,
                                  index: item.index,
                                  dataAccess: dataAccess,
                                  userRole: userRole,
                                });
                              }
                            }}
                            onLongPress={() => {
                              if (
                                userRole === 'super_admin' ||
                                dataAccess[0]?.empDelete
                              ) {
                                setDeleteId(item?.item);
                                setOpenDeleteModal(true);
                              }
                            }}>
                            <View style={styles.imageStyle}>
                              <Image
                                style={styles.cardImage}
                                source={
                                  item?.item?.imageUrl
                                    ? {uri: item?.item?.imageUrl}
                                    : require('../../Images/NoImg.png')
                                }
                              />
                            </View>

                            <View style={styles.cardRight}>
                              <Text
                                style={[
                                  styles.technicianDetails,
                                  isBlinking && {color: '#fff'},
                                ]}
                                numberOfLines={1}>
                                {item?.item?.name}
                              </Text>
                              <Text
                                style={[
                                  styles.technicianDetails,
                                  isBlinking && {color: '#fff'},
                                ]}
                                numberOfLines={1}>
                                {item?.item?.phone}
                              </Text>
                            </View>
                          </TouchableOpacity>
                        </Card>
                      </View>
                    );
                  }}
                  onEndReachedThreshold={1}
                />
              ) : (
                <View style={styles.noContentView}>
                  <Text style={styles.noCOntentText}>No Records Found !!</Text>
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
    width: '45%',
    height: '100%',
    borderRadius: 5,
    marginHorizontal: 5,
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
    paddingTop: 5,
    paddingBottom: 5,
    width: '100%',
    fontSize: 15,
    color: 'black',
  },
  imageStyle: {
    width: '40%',
    alignItems: 'flex-start',
    justifyContent: 'center',
    alignSelf: 'center',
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
