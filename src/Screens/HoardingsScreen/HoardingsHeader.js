import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  RefreshControl,
  TextInput,
} from 'react-native';
import {Dropdown} from 'react-native-element-dropdown';
import Api from '../../Api';
import {Card} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';
import {Modal} from 'react-native';
import IconUser from 'react-native-vector-icons/FontAwesome';

function HoardingsHeader(props) {
  const [dataAccess, setDataAccess] = useState('');
  const [userRole, setUserRole] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [dealerData, setDealerData] = useState([]);
  const [dealerName, setDealerName] = useState();
  const [dealerId, setDealerId] = useState();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [headerId, setHeaderId] = useState();
  const [headerData, setHeaderData] = useState([]);
  const [isListLoading, setIsListLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [isDeleteId, setIsDeleteId] = useState();
  const [searchValue, setSearchValue] = useState();
  const [filterData, setFilterData] = useState([]);

  const isFocused = useIsFocused();

  const dealearsList = dealerData?.map(item => ({
    label: item.agencyName,
    value: item.agencyName,
    id: item.id,
  }));

  const getAllMasterData = () => {
    setIsLoading(true);
    Api.get('/api/v1/master/').then(res => {
      const data = res?.data?.data;
      const hoardingDealer = data.filter(
        item => item.category === 'Hoarding Dealer',
      );
      setDealerData(hoardingDealer);
      setIsLoading(false);
      setRefreshing(false);
    });
  };

  const getHeaderData = value => {
    setIsListLoading(true);
    Api.get('/api/v1/hoardings/dealers/header/list', {
      params: {
        dealerId: value,
      },
    }).then(res => {
      const data = res.data.getHoardingDatas;
      setHeaderData(data);
      setFilterData(data);
      setIsListLoading(false);
      setRefreshing(false);
    });
  };

  const deleteHoardingHeader = () => {
    const headerId = isDeleteId;
    setIsLoading(true);
    Api.delete(
      `/api/v1/hoardings/delete/particular/header/${dealerId}/${headerId}`,
    ).then(res => {
      if (res?.status === 200) {
        getHeaderData(dealerId);
        setOpenDeleteModal(false);
        alert('Deleted Successfully!');
        setIsLoading(false);
      }
    });
  };

  const searchFilterFunction = text => {
    const newData = filterData.filter(item => {
      const itemData = `${item?.headerId?.hoardingsHeaderName.toUpperCase()} ${item?.place?.toUpperCase()}`;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setHeaderData(newData);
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
      getAllMasterData();
      setSearchValue('');
      if (
        dealerId === props?.route?.params?.isDealerId &&
        headerId === props?.route?.params?.isHeaderId
      ) {
        getHeaderData(dealerId);
      }
    }
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={styles.secView}>
          {userRole === 'super_admin' || dataAccess[0]?.hoardingsCreate ? (
            <View style={styles.editSectionStyle}>
              <TouchableOpacity
                onPress={() => {
                  props.navigation.navigate('hoardings_create');
                }}
                style={styles.editButton}>
                <Text style={styles.createButtonText}>Create</Text>
              </TouchableOpacity>
            </View>
          ) : null}
          {userRole === 'super_admin' ||
          dataAccess[0]?.hoardingsView ||
          dataAccess[0]?.hoardingsEdit ||
          dataAccess[0]?.hoardingsDelete ? (
            <View style={{height: '90%'}}>
              <View style={{padding: 20, paddingTop: 0, paddingBottom: 5}}>
                <Text style={styles.label}>Dealer</Text>
                <View style={styles.pickerSelectView}>
                  <Dropdown
                    style={styles.button1}
                    dropdownPosition="vertical"
                    placeholderStyle={styles.placeholderStyle1}
                    selectedTextStyle={styles.selectedTextStyle1}
                    itemTextStyle={styles.styleText}
                    inputSearchStyle={styles.inputSearchStyle}
                    iconStyle={styles.iconStyle1}
                    data={dealearsList ? dealearsList : null}
                    search
                    maxHeight={300}
                    labelField="label"
                    valueField="value"
                    placeholder="Select Dealer"
                    searchPlaceholder="Search..."
                    value={dealerName}
                    onChange={e => {
                      setIsListLoading(true);
                      setDealerName(e.value);
                      setDealerId(e.id);
                      getHeaderData(e.id);
                      setHeaderData([]);
                      setSearchValue('');
                    }}
                  />
                </View>
                <View style={styles.topSec}>
                  <IconUser name="search" size={18} color={'#0D59A9'} />
                  <TextInput
                    placeholder="Search By Header Name"
                    style={styles.textStyle}
                    onChangeText={values => {
                      searchFilterFunction(values);
                      setSearchValue(values);
                    }}
                    value={searchValue}
                  />
                </View>
              </View>
              {isListLoading ? (
                <View style={{flex: 1, justifyContent: 'center'}}>
                  <ActivityIndicator size={38} color={'#0D59A9'} />
                </View>
              ) : headerData?.length > 0 ? (
                <View style={{top: 20, height: '80%'}}>
                  <FlatList
                    data={headerData}
                    keyExtractor={(item, index) => {
                      index.toString();
                    }}
                    refreshControl={
                      <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => {
                          setRefreshing(true);
                          getHeaderData(dealerId);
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
                                setHeaderId(item?.item?.headerId?._id);
                                userRole === 'super_admin' ||
                                dataAccess[0]?.hoardingsEdit
                                  ? props.navigation.navigate(
                                      'edit_hoardings_bill',
                                      {
                                        list: item?.item,
                                        dealerName: dealerName,
                                      },
                                    )
                                  : null;
                              }}
                              onLongPress={() => {
                                if (
                                  userRole === 'super_admin' ||
                                  dataAccess[0]?.hoardingsDelete
                                ) {
                                  setIsDeleteId(item?.item?.headerId?._id);
                                  setOpenDeleteModal(true);
                                }
                              }}>
                              <View
                                style={{
                                  width: '80%',
                                }}>
                                <View style={styles.cardRight}>
                                  <Text
                                    style={styles.productStyle}
                                    numberOfLines={1}>
                                    Header
                                  </Text>
                                  <Text
                                    style={styles.colonStyle}
                                    numberOfLines={1}>
                                    :
                                  </Text>
                                  <Text
                                    style={styles.productNameStyle}
                                    numberOfLines={1}>
                                    {item?.item?.headerId?.hoardingsHeaderName}
                                  </Text>
                                </View>

                                <View style={styles.cardRight}>
                                  <Text
                                    style={styles.productStyle}
                                    numberOfLines={1}>
                                    Place
                                  </Text>
                                  <Text
                                    style={styles.colonStyle}
                                    numberOfLines={1}>
                                    :
                                  </Text>
                                  <Text
                                    style={styles.productNameStyle}
                                    numberOfLines={1}>
                                    {item?.item?.place}
                                  </Text>
                                </View>
                              </View>
                              <View
                                style={{
                                  width: '20%',
                                  justifyContent: 'center',
                                }}>
                                <View
                                  style={{
                                    borderLeftWidth: 1,
                                    borderLeftColor: 'black',
                                    height: '70%',
                                  }}>
                                  <View
                                    style={{
                                      justifyContent: 'center',
                                      alignItems: 'center',
                                    }}>
                                    <Text
                                      style={{
                                        fontWeight: 'bold',
                                        paddingBottom: 3,
                                      }}>
                                      Size
                                    </Text>
                                    <Text style={{fontSize: 12}}>
                                      {item?.item?.flexWidth +
                                        ' x ' +
                                        item?.item?.flexHeight}
                                    </Text>
                                  </View>
                                </View>
                              </View>
                            </TouchableOpacity>
                          </Card>
                        </View>
                      );
                    }}
                    onEndReachedThreshold={1}
                  />
                </View>
              ) : (
                <View style={styles.noContentView}>
                  <Text style={styles.noContentText}>
                    No Records to Display!!
                  </Text>
                </View>
              )}
            </View>
          ) : null}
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
                  deleteHoardingHeader();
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

export default HoardingsHeader;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#efe9f7',
  },
  secView: {
    flex: 1,
  },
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
  editSectionStyle: {
    padding: 20,
    paddingBottom: 0,
    height: '10%',
  },
  button1: {
    borderRadius: 5,
    paddingLeft: 10,
    color: 'black',
    width: '100%',
    height: '100%',
  },
  placeholderStyle1: {
    fontSize: 14,
    color: '#A6A6A6',
  },
  selectedTextStyle1: {
    fontSize: 14,
    color: 'black',
  },
  iconStyle1: {
    width: 20,
    height: 20,
    marginRight: 15,
  },
  styleText: {fontSize: 15},
  label: {
    fontWeight: '500',
    fontSize: 15,
    color: '#0D59A9',
  },
  pickerSelectView: {
    width: '100%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 45,
    marginTop: 2,
  },
  noContentText: {fontSize: 16},
  noContentView: {
    height: 500,
    width: '100%',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  technicianCard: {
    width: '100%',
    borderRadius: 10,
    marginTop: 5,
  },
  cardContent: {
    width: '100%',
    alignItems: 'center',
    padding: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
  productStyle: {
    width: '22%',
    fontWeight: 'bold',
  },
  colonStyle: {width: '5%', fontWeight: 'bold'},
  productNameStyle: {
    width: '73%',
  },
  technicianCardTouchable: {flex: 1, borderRadius: 10, flexDirection: 'row'},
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
  modalViewAudio: {
    width: 300,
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
  topSec: {
    backgroundColor: 'white',
    width: '100%',
    height: 45,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
    top: 20,
  },
});
