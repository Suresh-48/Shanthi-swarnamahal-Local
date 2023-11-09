import {Formik} from 'formik';
import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Image,
  Modal,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import {Card, Title} from 'react-native-paper';
import Trash from 'react-native-vector-icons/FontAwesome';
import {TextInput as Input, HelperText} from 'react-native-paper';
import moment from 'moment';
import Icon from 'react-native-vector-icons/FontAwesome';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import * as yup from 'yup';
import {styles} from '../../CascadingStyleSheet/commonStyles';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

function Master({navigation}) {
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);
  const isFocused = useIsFocused();
  const [refreshing, setRefreshing] = useState(false);
  const [loadMore, setLoadMore] = useState(false);
  const [limit, setLimit] = useState(10);
  const [searchValue, setSearchValue] = useState('');
  const [searchData, setSearchData] = useState([]);
  const [userRole, setUserRole] = useState('');
  const [dataAccess, setDataAccess] = useState('');
  const [masterLength, setMasterLength] = useState('');
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState();

  const getAllMasterData = () => {
    Api.get('/api/v1/master/', {
      params: {
        limit: limit,
      },
    }).then(res => {
      const data = res?.data?.data;
      const getLength = res?.data?.masterLength;
      setMasterLength(getLength);
      setData(data);
      setSearchData(data);
      setIsLoading(false);
      setRefreshing(false);
      setLoadMore(false);
    });
  };

  const getLoader = () => {
    if (!searchValue) {
      if (masterLength === data?.length) {
        setLoadMore(false);
      } else {
        setLimit(prevLimit => prevLimit + 10);
        setLoadMore(true);
        Api.get('/api/v1/master/', {
          params: {
            limit: limit,
          },
        })
          .then(res => {
            const data = res?.data?.data;
            const getLength = res?.data?.data?.masterLength;
            setMasterLength(getLength);
            setData(data);
            setSearchData(data);
            setIsLoading(false);
            setRefreshing(false);
            setLoadMore(false);
          })
          .catch(error => {
            console.error(error);
            setLoadMore(false);
          });
      }
    }
  };

  //load more
  const renderLoader = () => {
    return (
      <View style={{alignItems: 'center', marginVertical: 15}}>
        {data?.length < 10
          ? null
          : loadMore === true && (
              <ActivityIndicator size={38} color={'#0D59A9'} />
            )}
      </View>
    );
  };

  const searchFilterFunction = text => {
    const newData = searchData?.filter(item => {
      const itemData = `${item.agencyName.toUpperCase()} ${item.phoneNum.toUpperCase()} ${item.typeOfServices.toUpperCase()} ${item.email.toUpperCase()} ${item.category.toUpperCase()} ${item.jobTitle.toUpperCase()}`;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setData(newData);
  };

  const deleteUser = () => {
    setOpenDeleteModal(false);
    setIsLoading(true);
    Api.delete(`/api/v1/master/${deleteId}`).then(res => {
      setIsLoading(false);
      getAllMasterData();
      alert('Deleted');
    });
  };

  useEffect(() => {
    if (isFocused) {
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
      // if (isFocused) {
      getAllMasterData();
      // }
      return () => {
        setIsLoading(true);
      };
    }
  }, [isFocused]);

  return (
    <View style={style.contentMain}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={style.mainSec}>
          {userRole === 'super_admin' ||
          dataAccess[0]?.masterCreate ||
          dataAccess[0]?.masterView ||
          dataAccess[0]?.masterDelete ? (
            <View style={styles.topMain}>
              <View style={styles.editSectionStyle}>
                {userRole === 'super_admin' || dataAccess[0]?.masterCreate ? (
                  <TouchableOpacity
                    onPress={() => navigation.navigate('master_create')}
                    style={styles.editButton}>
                    <Text style={styles.createButtonText}>Create</Text>
                  </TouchableOpacity>
                ) : null}
              </View>
              {userRole === 'super_admin' ||
              dataAccess[0]?.masterView ||
              dataAccess[0].masterDelete ? (
                <View style={styles.topSec}>
                  <IconUser name="search" size={18} color={'#0D59A9'} />
                  <TextInput
                    placeholder="Search Master..."
                    onChangeText={values => {
                      searchFilterFunction(values);
                      setSearchValue(values);
                    }}
                    value={searchValue}
                    style={style.textStyle}
                  />
                </View>
              ) : null}
            </View>
          ) : null}

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => {
                  setRefreshing(true);
                  getAllMasterData();
                }}
              />
            }>
            {userRole === 'super_admin' ||
            dataAccess[0]?.masterView ||
            dataAccess[0]?.masterEdit ||
            dataAccess[0]?.masterDelete ? (
              <KeyboardAvoidingView enabled>
                <View style={styles.containerView}>
                  {data?.length > 0 ? (
                    <FlatList
                      data={data?.slice(0, limit)}
                      keyExtractor={(item, index) => {
                        index.toString();
                      }}
                      renderItem={item => {
                        return (
                          <View style={styles.cardContent}>
                            <Card style={style.technicianCard} elevation={5}>
                              <TouchableOpacity
                                style={styles.technicianCardTouchable}
                                onPress={() => {
                                  if (
                                    userRole === 'super_admin' ||
                                    dataAccess[0]?.masterEdit
                                  ) {
                                    navigation.navigate('edit_master', {
                                      MasterId: item?.item,
                                    });
                                  }
                                }}
                                onLongPress={() => {
                                  if (
                                    userRole === 'super_admin' ||
                                    dataAccess[0].masterDelete
                                  ) {
                                    setDeleteId(item?.item?.id);
                                    setOpenDeleteModal(true);
                                  }
                                }}>
                                <View>
                                  <Text style={style.cardLeftText}>
                                    Agency Name
                                  </Text>
                                  <Text style={style.cardLeftText}>
                                    Category
                                  </Text>

                                  <Text style={style.cardLeftText}>
                                    Phone Number
                                  </Text>
                                  <Text style={style.cardLeftText}>
                                    Type Of Services
                                  </Text>
                                </View>
                                <View>
                                  <Text style={style.colonStyle}> :</Text>
                                  <Text style={style.colonStyle}> :</Text>
                                  <Text style={style.colonStyle}> :</Text>
                                  <Text style={style.colonStyle}> :</Text>
                                </View>
                                <View style={{width: '50%'}}>
                                  <Text
                                    style={style.cardRightText}
                                    numberOfLines={1}>
                                    {item?.item?.agencyName}
                                  </Text>
                                  <Text
                                    style={style.cardRightText}
                                    numberOfLines={1}>
                                    {item?.item?.category}
                                  </Text>
                                  <Text
                                    style={style.cardRightText}
                                    numberOfLines={1}>
                                    {item?.item?.phoneNum}
                                  </Text>
                                  <Text
                                    style={style.cardRightText}
                                    numberOfLines={1}>
                                    {item?.item?.typeOfServices}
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
                      <Text style={styles.noContentText}>
                        Master Yet To Be Created...!
                      </Text>
                    </View>
                  )}
                </View>
              </KeyboardAvoidingView>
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
          </ScrollView>

          <Modal
            animationType="slide"
            transparent={true}
            visible={launchModalOpen}
            onRequestClose={() => setLaunchModalOpen(false)}>
            <View style={styles.imageModalView}>
              <View style={styles.imgModalView}>
                <View style={{alignItems: 'center'}}>
                  <TouchableOpacity
                    style={{
                      width: 80,
                      height: 40,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'gray',
                      borderRadius: 10,
                      margin: 10,
                    }}
                    onPress={() => {
                      openCamera();
                      setLaunchModalOpen(false);
                    }}>
                    <Text style={{color: '#fff', fontWeight: 'bold'}}>
                      Camera
                    </Text>
                  </TouchableOpacity>
                  <Text style={{fontWeight: 'bold'}}>OR</Text>
                  <TouchableOpacity
                    style={{
                      width: 80,
                      height: 40,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: '#0D59A9',
                      borderRadius: 10,
                      margin: 10,
                    }}
                    onPress={() => {
                      openGallery();
                      setLaunchModalOpen(false);
                    }}>
                    <Text style={{color: '#fff', fontWeight: 'bold'}}>
                      Gallery
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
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

export default Master;

const style = StyleSheet.create({
  createButton: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  mainSec: {
    paddingTop: 5,
    flex: 1,
  },
  contentMain: {
    flex: 1,
    backgroundColor: '#efe9f7',
    justifyContent: 'center',
  },
  technicianCard: {
    width: '90%',
    height: 'auto',
    borderRadius: 10,
    margin: 8,
    marginBottom: 0,
    padding: 5,
    paddingTop: 0,
  },
  SectionStyle: {
    width: '100%',
    paddingTop: 3,
  },
  labels: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
    marginTop: 10,
  },
  cardBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardLeftText: {
    padding: 7,
    paddingLeft: 10,
    paddingBottom: 2,
    fontSize: 14,
    fontWeight: 'bold',
  },
  colonStyle: {padding: 7, fontSize: 15, fontWeight: 'bold', paddingBottom: 0},
  cardRightText: {
    padding: 7,
    paddingLeft: 10,
    fontSize: 14,
    paddingBottom: 2,
    paddingRight: 0,
  },
  textStyle: {
    width: '90%',
    paddingLeft: 15,
    backgroundColor: '#fff',
  },
  topSec: {
    backgroundColor: '#f4f4f4',
    width: '100%',
    height: 45,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    margin: 15,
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
