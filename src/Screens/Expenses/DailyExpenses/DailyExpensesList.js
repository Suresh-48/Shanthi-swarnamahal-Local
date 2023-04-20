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
} from 'react-native';
import IconUser from 'react-native-vector-icons/FontAwesome';
import moment from 'moment';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {Card} from 'react-native-paper';
import Api from '../../../Api';
import Trash from 'react-native-vector-icons/FontAwesome';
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
  const [expensesViewAccess, setExpensesViewAccess] = useState('');
  const [expensesEditAccess, setExpensesEditAccess] = useState('');
  const [expensesDeleteAccess, setExpensesDeleteAccess] = useState('');

  const isFocused = useIsFocused();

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
    const id = getDetails?.item?.id;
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

  useEffect(() => {
    async function fetchData() {
      try {
        const userRole = await AsyncStorage.getItem('role');
        const expensesViewAccess = await AsyncStorage.getItem('expensesView');
        const expensesEditAccess = await AsyncStorage.getItem('expensesEdit');
        const expensesDeleteAccess = await AsyncStorage.getItem(
          'expensesDelete',
        );

        setUserRole(userRole);
        setExpensesViewAccess(expensesViewAccess);
        setExpensesEditAccess(expensesEditAccess);
        setExpensesDeleteAccess(expensesDeleteAccess);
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
      {userRole === 'super_admin' || expensesViewAccess === 'true' ? (
        <View style={{flex: 1}}>
          {isLoading ? (
            <View style={{flex: 1, justifyContent: 'center'}}>
              <ActivityIndicator size={38} color={'#0D59A9'} />
            </View>
          ) : (
            <View style={styles.secDiv}>
              <View style={{padding: 20}}>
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
                {data?.length > 0 ? (
                  <FlatList
                    // data={data.slice(0, limit)}
                    data={data}
                    keyExtractor={(item, index) => {
                      index.toString();
                    }}
                    refreshControl={
                      <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => {
                          setRefreshing(true);
                          getDailyExpenseBilldetails();
                          setSelectedOverallFromDate('');
                          setSelectedOverallToDate('');
                          setSearchValue('');
                        }}
                      />
                    }
                    renderItem={item => {
                      return (
                        <View style={styles.cardContent}>
                          <Card style={styles.cardStyle}>
                            {userRole === 'super_admin' ||
                            expensesDeleteAccess === 'true' ? (
                              <View
                                style={{
                                  justifyContent: 'center',
                                  alignItems: 'flex-end',
                                  paddingRight: 10,
                                  paddingTop: 10,
                                }}>
                                <TouchableOpacity
                                  onPress={() => {
                                    setOpenDeleteModal(true);
                                    setGetDetails(item);
                                  }}>
                                  <Trash
                                    name="trash"
                                    color={'#D22B2B'}
                                    size={20}
                                  />
                                </TouchableOpacity>
                              </View>
                            ) : null}

                            <TouchableOpacity
                              style={styles.cardBtn}
                              onPress={() => {
                                if (
                                  userRole === 'super_admin' ||
                                  expensesEditAccess === 'true'
                                ) {
                                  props.navigation.navigate(
                                    'daily_expenses_edit',
                                    {
                                      item,
                                    },
                                  );
                                }
                              }}>
                              <View>
                                <Text style={styles.cardLeftText}>
                                  Header Name
                                </Text>
                                <Text style={styles.cardLeftText}>Name</Text>
                                <Text style={styles.cardLeftText}>id</Text>
                                <Text style={styles.cardLeftText}>Date</Text>
                                <Text style={styles.cardLeftText}>Amount</Text>
                                <Text style={styles.cardLeftText}>
                                  Due Date
                                </Text>
                                <Text style={styles.cardLeftText}>Remarks</Text>
                              </View>
                              <View style={{padding: 10}}>
                                <Text style={styles.colonStyle}> :</Text>
                                <Text style={styles.colonStyle}> :</Text>
                                <Text style={styles.colonStyle}> :</Text>
                                <Text style={styles.colonStyle}> :</Text>
                                <Text style={styles.colonStyle}> :</Text>
                                <Text style={styles.colonStyle}> :</Text>
                                <Text style={styles.colonStyle}> :</Text>
                              </View>
                              <View style={{width: '50%'}}>
                                <Text
                                  style={styles.cardRightText}
                                  numberOfLines={1}>
                                  {
                                    item?.item?.headerId
                                      ?.dailyExpensesHeaderName
                                  }
                                </Text>
                                <Text
                                  style={styles.cardRightText}
                                  numberOfLines={1}>
                                  {item?.item?.name}
                                </Text>
                                <Text
                                  style={styles.cardRightText}
                                  numberOfLines={1}>
                                  {item?.item?.billId}
                                </Text>

                                <Text
                                  style={styles.cardRightText}
                                  numberOfLines={1}>
                                  {moment(item?.item?.date).format(
                                    'DD MMM YYYY',
                                  )}
                                </Text>

                                <Text style={styles.cardRightText}>
                                  {item?.item?.amount}
                                </Text>
                                <Text style={styles.cardRightText}>
                                  {item?.item?.dueDate}
                                </Text>
                                <Text
                                  style={styles.cardRightText}
                                  numberOfLines={1}>
                                  {item?.item?.remarks}
                                </Text>
                              </View>
                            </TouchableOpacity>
                          </Card>
                        </View>
                      );
                    }}
                    // ListFooterComponent={renderLoader}
                    // onEndReached={getLoader}
                    onEndReachedThreshold={0.5}
                  />
                ) : (
                  <View style={styles.noContentView}>
                    <Text style={styles.noContentText}>
                      Daily Expenses Yet To Be Created...!
                    </Text>
                  </View>
                )}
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
  secDiv: {paddingBottom: 0, flex: 1},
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
  cardStyle: {
    borderRadius: 10,
    elevation: 10,
    width: '90%',
    margin: 5,
    marginLeft: 0,
    marginRight: 0,
    backgroundColor: '#fff',
  },
  cardBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  containerView: {flex: 1},
  cardContent: {
    // width: '100%',
    alignItems: 'center',
  },
  cardLeftText: {
    padding: 7,
    paddingLeft: 15,
    fontSize: 14,
    fontWeight: 'bold',
    paddingTop: 0,
  },
  colonStyle: {padding: 7, fontSize: 15, fontWeight: 'bold', paddingTop: 0},
  cardRightText: {padding: 7.8, paddingLeft: 10, fontSize: 14, paddingTop: 0},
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
  noContentText: {fontSize: 16},
  noContentView: {
    height: 500,
    width: '100%',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
});
