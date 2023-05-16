import React, {useEffect, useState} from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Modal,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import IconUser from 'react-native-vector-icons/FontAwesome';
import moment from 'moment';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../../Api';
import Trash from 'react-native-vector-icons/FontAwesome';
import Edit from 'react-native-vector-icons/FontAwesome5';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

function DailyExpensesList(props) {
  const [selectedOverallFromDate, setSelectedOverallFromDate] = useState('');
  const [overallFromDatePicker, setOverallFromDatePicker] = useState(false);
  const [selectedOverallToDate, setSelectedOverallToDate] = useState('');
  const [overallToDatePicker, setOverallToDatePicker] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [getDetails, setGetDetails] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [dataAccess, setDataAccess] = useState('');

  const isFocused = useIsFocused();

  const header = ['Header', 'Amount', 'Actions'];

  const noReportContent = [['No Reports To Display...!']];

  // From Date
  const showOverallFromDate = () => {
    setOverallFromDatePicker(true);
  };

  const hideOverallFromDate = () => {
    setOverallFromDatePicker(false);
  };

  const handleOverallFromDateConfirm = date => {
    setSelectedOverallFromDate(date);
    hideOverallFromDate();
  };

  // To Date
  const showOverallToDate = () => {
    setOverallToDatePicker(true);
  };

  const hideOverallToDate = () => {
    setOverallToDatePicker(false);
  };

  const handleOverallToDateConfirm = date => {
    setSelectedOverallToDate(date);
    hideOverallToDate();
  };

  const getDailyExpenseBilldetails = () => {
    setIsLoading(true);
    Api.get('/api/v1/daily/expenses/bill').then(res => {
      const data = res?.data?.getDetails;
      setData(data);
      setFilterData(data);
      setRefreshing(false);
      setIsLoading(false);
    });
  };

  const searchFilterFunction = text => {
    const newData = filterData.filter(item => {
      const itemData = `${item.headerId.dailyExpensesHeaderName.toUpperCase()}
       ${item.billId.toUpperCase()}
       `;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setData(newData);
  };

  const deleteBill = () => {
    const id = getDetails?.id;
    Api.delete(`/api/v1/daily/expenses/bill/${id}`).then(res => {
      getDailyExpenseBilldetails();
      alert('Deleted Successfully');
    });
  };

  const getOverallFilterdate = () => {
    Api.get('/api/v1/daily/expenses/filter', {
      params: {
        fromDate: selectedOverallFromDate,
        toDate: selectedOverallToDate,
      },
    }).then(res => {
      const data = res?.data?.filter;
      setData(data);
    });
  };

  let headerData = data?.map((list, index) => {
    return [
      list?.dailyExpensesHeaderName,
      // list?.name,
      // moment(list?.date).format('DD MMM YYYY'),
      list?.totalAmount,
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Text
          onPress={() =>
            props.navigation.navigate('specific_expenses_screen', {
              state: list?.id,
            })
          }
          style={{
            textDecorationLine: 'underline',
            color: 'blue',
            fontSize: 13,
          }}>
          View
        </Text>
      </View>,
      // <View>
      //   {userRole === 'super_admin' || dataAccess[0]?.expensesEdit ? (
      //     <TouchableOpacity
      //       onPress={() => {
      //         props.navigation.navigate('daily_expenses_edit', {
      //           list,
      //         });
      //       }}
      //       style={{alignItems: 'center', justifyContent: 'center'}}>
      //       <Edit name="edit" color={'#0D59A9'} size={14} />
      //     </TouchableOpacity>
      //   ) : (
      //     <View style={{alignItems: 'center', justifyContent: 'center'}}>
      //       <Text>-</Text>
      //     </View>
      //   )}
      // </View>,
      // <View>
      //   {userRole === 'super_admin' || dataAccess[0]?.expensesDelete ? (
      //     <TouchableOpacity
      //       onPress={() => {
      //         setOpenDeleteModal(true);
      //         setGetDetails(list);
      //       }}
      //       style={{alignItems: 'center', justifyContent: 'center'}}>
      //       <Trash name="trash" color={'#D22B2B'} size={15} />
      //     </TouchableOpacity>
      //   ) : (
      //     <View style={{alignItems: 'center', justifyContent: 'center'}}>
      //       <Text>-</Text>
      //     </View>
      //   )}
      // </View>,
    ];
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
      getDailyExpenseBilldetails();
    }
    return () => {
      setIsLoading(true);
    };
  }, [isFocused]);

  return (
    <View style={styles.mainDiv}>
      {userRole === 'super_admin' || dataAccess[0]?.expensesView ? (
        <View style={{flex: 1}}>
          {isLoading ? (
            <View style={{flex: 1, justifyContent: 'center'}}>
              <ActivityIndicator size={38} color={'#0D59A9'} />
            </View>
          ) : (
            <View style={styles.secDiv}>
              <View style={{padding: 20, paddingBottom: 0}}>
                <View style={styles.topSec}>
                  <IconUser name="search" size={18} color={'#0D59A9'} />
                  <TextInput
                    placeholder="Search By Name Or ID"
                    style={styles.textStyle}
                    onChangeText={values => {
                      searchFilterFunction(values);
                      setSearchValue(values);
                    }}
                    value={searchValue}
                  />
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    width: '100%',
                    justifyContent: 'space-between',
                    paddingBottom: 10,
                    paddingTop: 20,
                  }}>
                  <View style={{width: '48%'}}>
                    <TouchableOpacity
                      style={styles.overallInputStyle}
                      onPress={showOverallFromDate}>
                      <IconCalendar name="calendar" size={18} color="#0D59A9" />
                      <Text
                        style={
                          selectedOverallFromDate
                            ? {paddingLeft: 10, color: 'black', fontSize: 15}
                            : {paddingLeft: 10, color: 'gray', fontSize: 13}
                        }>
                        {` ${
                          selectedOverallFromDate
                            ? moment(selectedOverallFromDate).format(
                                'DD MMM YYYY',
                              )
                            : 'Select From Date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={overallFromDatePicker}
                        mode="date"
                        onConfirm={handleOverallFromDateConfirm}
                        onCancel={hideOverallFromDate}
                        value={selectedOverallFromDate}
                      />
                    </TouchableOpacity>
                  </View>
                  <View style={{width: '48%'}}>
                    <TouchableOpacity
                      style={styles.overallInputStyle}
                      onPress={showOverallToDate}>
                      <IconCalendar name="calendar" size={18} color="#0D59A9" />
                      <Text
                        style={
                          selectedOverallToDate
                            ? {paddingLeft: 10, color: 'black', fontSize: 15}
                            : {paddingLeft: 10, color: 'gray', fontSize: 13}
                        }>
                        {` ${
                          selectedOverallToDate
                            ? moment(selectedOverallToDate).format(
                                'DD MMM YYYY',
                              )
                            : 'Select To Date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={overallToDatePicker}
                        mode="date"
                        onConfirm={handleOverallToDateConfirm}
                        onCancel={hideOverallToDate}
                        value={selectedOverallToDate}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
                <View
                  style={{
                    alignItems: 'center',
                    paddingBottom: 10,
                    paddingTop: 10,
                    flexDirection: 'row',
                    justifyContent: 'flex-end',
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      getDailyExpenseBilldetails();
                      setSelectedOverallFromDate('');
                      setSelectedOverallToDate('');
                      setSearchValue('');
                    }}
                    style={{
                      height: 40,
                      width: 120,
                      backgroundColor: '#0D59A9',
                      borderRadius: 5,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 20,
                      flexDirection: 'row',
                    }}>
                    <Text style={styles.applyText}>Refresh</Text>
                    <Trash
                      style={{marginLeft: 10}}
                      name="refresh"
                      color={'#fff'}
                      size={16}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => getOverallFilterdate()}
                    style={{
                      height: 40,
                      width: 120,
                      backgroundColor:
                        selectedOverallFromDate && selectedOverallToDate
                          ? '#0D59A9'
                          : 'gray',
                      borderRadius: 5,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    disabled={
                      selectedOverallFromDate && selectedOverallToDate
                        ? false
                        : true
                    }>
                    <Text style={styles.applyText}>Search</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.containerView}>
                <Table
                  borderStyle={{
                    borderWidth: 1,
                    borderColor: 'black',
                  }}>
                  <Row
                    data={header}
                    style={{backgroundColor: '#0D59A9'}}
                    height={40}
                    flexArr={[1, 1.5, 0.7, 1, 0.5, 0.6]}
                    textStyle={{
                      textAlign: 'center',
                      fontSize: 11,
                      color: '#fff',
                      fontWeight: 'bold',
                    }}
                  />
                  <ScrollView
                    keyboardShouldPersistTaps="handled"
                    refreshControl={
                      <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => {
                          setRefreshing(true);
                          getDailyExpenseBilldetails();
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
                            ? [1, 1.5, 0.7, 1, 0.5, 0.6]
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
          )}
          <Modal
            animationType="slide"
            transparent={true}
            visible={openDeleteModal}>
            <View style={styles.centeredViewAudio}>
              <View style={styles.modalViewAudio}>
                <Text
                  style={{color: 'black', fontSize: 18, fontWeight: 'bold'}}>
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
                    <Text style={{color: '#fff', fontWeight: 'bold'}}>
                      Cancel
                    </Text>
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
                      setOpenDeleteModal(false);
                      deleteBill();
                    }}>
                    <Text style={{color: '#fff', fontWeight: 'bold'}}>
                      Delete
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        </View>
      ) : null}
    </View>
  );
}

export default DailyExpensesList;

const styles = StyleSheet.create({
  mainDiv: {flex: 1, backgroundColor: '#fff'},
  secDiv: {flex: 1},
  topSec: {
    backgroundColor: 'white',
    width: '100%',
    height: 45,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
  },
  textStyle: {
    width: '90%',
    paddingLeft: 15,
  },
  overallInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  applyText: {color: 'white', fontSize: 15, fontWeight: 'bold'},
  containerView: {
    padding: 20,
    paddingTop: 0,
    height: '60%',
    paddingBottom: 0,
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
