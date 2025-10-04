import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Modal,
} from 'react-native';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Row, Rows, Table, TableWrapper} from 'react-native-table-component';
import moment from 'moment';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Edit from 'react-native-vector-icons/FontAwesome5';
import Icon from 'react-native-vector-icons/FontAwesome';

function HallMarkList(props) {
  const [isLoading, setIsLoading] = useState(true);
  const [dataAccess, setDataAccess] = useState('');
  const [userRole, setUserRole] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [hallMarkData, setHallMarkData] = useState([]);
  const [hallMarkSearchData, setHallMarkSearchData] = useState([]);
  const [fromDatePickerVisibility, setFromDatePickerVisibility] =
    useState(false);
  const [fromDate, setFromDate] = useState('');
  const [toDatePickerVisibility, setToDatePickerVisibility] = useState(false);
  const [toDate, setToDate] = useState('');
  const [isDeleteId, setIsDeleteId] = useState();
  const [deleteModal, setDeleteModal] = useState(false);

  const isFocused = useIsFocused();

  const header = ['Hall Mark Center', 'Item', 'Type', 'PCS', 'Edit', 'Del'];

  const noReportContent = [['No Records To Display...!']];

  // From Date
  const hideFromDatePicker = () => {
    setFromDatePickerVisibility(false);
  };

  const showFromDatePicker = () => {
    setFromDatePickerVisibility(true);
  };

  const FromDateConfirm = selectedDate => {
    setFromDate(selectedDate);
    hideFromDatePicker();
  };

  // To Date
  const hideToDatePicker = () => {
    setToDatePickerVisibility(false);
  };

  const showToDatePicker = () => {
    setToDatePickerVisibility(true);
  };

  const ToDateConfirm = selectedDate => {
    const fromDateTimestamp = fromDate.getTime();
    const selectedDateTimestamp = selectedDate.getTime();

    if (fromDateTimestamp > selectedDateTimestamp) {
      alert('Please select To Date greater than or equal to From Date');
      hideToDatePicker();
    } else {
      setToDate(selectedDate);
      hideToDatePicker();
    }
  };

  let headerData = hallMarkData?.map((item, index) => {
    return [
      item?.hallMarkCenter,
      item?.itemName,
      item?.type,
      item?.pcs,
      <View>
        {userRole === 'super_admin' || dataAccess[0]?.hallMarkEdit ? (
          <TouchableOpacity
            onPress={() => {
              props.navigation.navigate('hallmark_edit', {
                id: item?.id,
              });
            }}
            style={{alignItems: 'center', justifyContent: 'center'}}>
            <Edit name="edit" color={'#0D59A9'} size={14} />
          </TouchableOpacity>
        ) : (
          <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <Text>-</Text>
          </View>
        )}
      </View>,
      <View>
        {userRole === 'super_admin' || dataAccess[0]?.hallMarkDelete ? (
          <TouchableOpacity
            onPress={() => {
              setDeleteModal(true);
              setIsDeleteId(item?.id);
            }}
            style={{alignItems: 'center', justifyContent: 'center'}}>
            <Icon name="trash" color={'#D22B2B'} size={15} />
          </TouchableOpacity>
        ) : (
          <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <Text>-</Text>
          </View>
        )}
      </View>,
    ];
  });

  const searchFilterFunction = text => {
    const newData = hallMarkSearchData.filter(item => {
      const itemData = `${item?.hallMarkCenter?.toUpperCase()}
      ${item?.itemName?.toUpperCase()}
      ${item?.type?.toUpperCase()}
      `;
      const textData = text.toUpperCase();
      return itemData.indexOf(textData) > -1;
    });
    setHallMarkData(newData);
  };

  const getAllHallMark = value => {
    Api.get('/api/v1/hallmark/getAll', {
      params: {
        fromDate: value ? '' : fromDate,
        toDate: value ? '' : toDate,
      },
    }).then(res => {
      const data = res?.data?.getHallMarkDatas;
      setHallMarkData(data);
      setHallMarkSearchData(data);
      setIsLoading(false);
      setRefreshing(false);
    });
  };

  const handleDelete = () => {
    setIsLoading(true);
    Api.delete(`/api/v1/hallmark/data/${isDeleteId}`).then(res => {
      setIsLoading(false);
      setDeleteModal(false);
      alert('Deleted Successfully!!');
      getAllHallMark();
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
      getAllHallMark();
      setFromDate('');
      setToDate('');
      setIsLoading(true);
    }
    return () => {
      setIsLoading(true);
      getAllHallMark();
    };
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={styles.bottomStyle}>
          <View style={styles.topMain}>
            {userRole === 'super_admin' || dataAccess[0]?.hallMarkCreate ? (
              <View style={styles.editSectionStyle}>
                <TouchableOpacity
                  onPress={() => props.navigation.navigate('hallmark_create')}
                  style={styles.editButton}>
                  <Text style={styles.createButtonText}>Create</Text>
                </TouchableOpacity>
              </View>
            ) : null}

            {userRole === 'super_admin' ||
            dataAccess[0]?.hallMarkView ||
            dataAccess[0]?.hallMarkEdit ||
            dataAccess[0]?.hallMarkDelete ? (
              <View style={styles.topSec}>
                <IconUser name="search" size={16} color={'#0D59A9'} />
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
          dataAccess[0]?.hallMarkView ||
          dataAccess[0]?.hallMarkEdit ||
          dataAccess[0]?.hallMarkDelete ? (
            <View
              style={{
                justifyContent: 'space-between',
                padding: 20,
                paddingBottom: 0,
                paddingTop: 0,
              }}>
              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <View style={{width: '47%'}}>
                  <Text style={styles.label}>From Date</Text>
                  <TouchableOpacity
                    style={styles.dateInputStyle}
                    onPress={showFromDatePicker}>
                    <Icon name="calendar" size={18} color="#0D59A9" />
                    <Text
                      style={
                        !fromDate
                          ? {
                              paddingLeft: 10,
                              color: 'gray',
                              fontSize: 12,
                            }
                          : {
                              paddingLeft: 10,
                              color: 'black',
                              fontSize: 15,
                            }
                      }>
                      {` ${
                        fromDate
                          ? moment(fromDate).format('DD MMM YYYY')
                          : 'Select From Date'
                      }`}
                    </Text>
                    <DateTimePickerModal
                      isVisible={fromDatePickerVisibility}
                      mode="date"
                      onConfirm={FromDateConfirm}
                      onCancel={hideFromDatePicker}
                      value={fromDate}
                      maximumDate={Date.now()}
                    />
                  </TouchableOpacity>
                </View>
                <View style={{width: '47%'}}>
                  <Text style={styles.label}>To Date</Text>
                  <TouchableOpacity
                    disabled={fromDate ? false : true}
                    style={
                      fromDate
                        ? styles.dateInputStyle
                        : styles.dateInputStyleDis
                    }
                    onPress={showToDatePicker}>
                    <Icon name="calendar" size={18} color="#0D59A9" />
                    <Text
                      style={
                        !toDate
                          ? {
                              paddingLeft: 10,
                              color: 'gray',
                              fontSize: 12,
                            }
                          : {
                              paddingLeft: 10,
                              color: 'black',
                              fontSize: 15,
                            }
                      }>
                      {` ${
                        toDate
                          ? moment(toDate).format('DD MMM YYYY')
                          : 'Select To Date'
                      }`}
                    </Text>
                    <DateTimePickerModal
                      isVisible={toDatePickerVisibility}
                      mode="date"
                      onConfirm={ToDateConfirm}
                      onCancel={hideToDatePicker}
                      value={toDate}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <View
                style={{
                  padding: 10,
                  paddingRight: 0,
                  flexDirection: 'row',
                  justifyContent: 'flex-end',
                }}>
                <TouchableOpacity
                  onPress={() => {
                    setIsLoading(true);
                    setFromDate('');
                    setToDate('');
                    getAllHallMark('isTrue');
                  }}
                  style={{
                    height: 40,
                    width: 120,
                    backgroundColor: '#0D59A9',
                    borderRadius: 5,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 20,
                  }}>
                  <Text style={styles.applyText}>Refresh</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={toDate ? styles.searchButton : styles.searchButtonDis}
                  disabled={toDate ? false : true}
                  onPress={() => getAllHallMark()}>
                  <IconUser
                    name="search"
                    size={15}
                    color={'#fff'}
                    style={{paddingRight: 10}}
                  />
                  <Text style={styles.createButtonText}>Search By Date</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : null}

          {userRole === 'super_admin' ||
          dataAccess[0]?.hallMarkView ||
          dataAccess[0]?.hallMarkEdit ||
          dataAccess[0]?.hallMarkDelete ? (
            <View style={styles.containerView}>
              <View style={{height: '97%'}}>
                <Table borderStyle={{borderWidth: 1, borderColor: 'black'}}>
                  <Row
                    data={header}
                    style={{backgroundColor: '#0D59A9'}}
                    height={30}
                    flexArr={[1.5, 1, 0.8, 0.4, 0.4, 0.4]}
                    textStyle={{
                      textAlign: 'center',
                      fontSize: 10,
                      color: '#fff',
                      fontWeight: 'bold',
                    }}
                  />
                  <ScrollView
                    refreshControl={
                      <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => {
                          setFromDate('');
                          setToDate('');
                          setRefreshing(true);
                          getAllHallMark('isTrue');
                        }}
                        colors={['#0D59A9']}
                        progressBackgroundColor="#fff"
                      />
                    }
                    showsVerticalScrollIndicator={false}>
                    <TableWrapper
                      borderStyle={{borderWidth: 1}}
                      style={{
                        flexDirection: 'row',
                      }}>
                      <Rows
                        data={
                          headerData?.length > 0 ? headerData : noReportContent
                        }
                        flexArr={
                          headerData?.length > 0
                            ? [1.5, 1, 0.8, 0.4, 0.4, 0.4]
                            : [1]
                        }
                        textStyle={{
                          textAlign: 'center',
                          fontSize: 11,
                          height: 25,
                          textAlignVertical: 'center',
                        }}
                      />
                    </TableWrapper>
                  </ScrollView>
                </Table>
              </View>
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
      <Modal
        animationType="slide"
        transparent={true}
        visible={deleteModal}
        onRequestClose={() => setDeleteModal(false)}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio1}>
            <Text style={{fontSize: 16, padding: 10}}>
              Are you sure want to Delete?
            </Text>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 100,
                  height: 40,
                  borderRadius: 5,
                  backgroundColor: 'gray',
                  margin: 5,
                }}
                onPress={() => {
                  setDeleteModal(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 100,
                  height: 40,
                  borderRadius: 5,
                  backgroundColor: '#D22B2B',
                  margin: 5,
                }}
                onPress={() => handleDelete()}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Ok</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default HallMarkList;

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
  containerView: {height: '88%', flex: 1, padding: 20, paddingTop: 0},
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
  searchButton: {
    backgroundColor: '#0D59A9',
    width: 150,
    height: 40,
    borderRadius: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchButtonDis: {
    backgroundColor: 'gray',
    width: 150,
    height: 40,
    borderRadius: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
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
    height: 40,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    margin: 15,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    color: '#0D59A9',
  },
  dateInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 40,
    padding: 10,
    paddingBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateInputStyleDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 40,
    padding: 10,
    paddingBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#dddddd',
  },
  applyText: {color: 'white', fontSize: 15, fontWeight: 'bold'},
  modalViewAudio1: {
    width: 300,
    backgroundColor: 'white',
    borderRadius: 10,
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
