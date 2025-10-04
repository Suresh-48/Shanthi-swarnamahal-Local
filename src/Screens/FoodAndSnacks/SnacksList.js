import React, {useEffect, useRef, useState} from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  ActivityIndicator,
  Modal,
} from 'react-native';
import moment from 'moment';
import IconUser from 'react-native-vector-icons/FontAwesome';
import {Row, Rows, Table, TableWrapper} from 'react-native-table-component';
import {TextInput as Input} from 'react-native-paper';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';
import {Dropdown} from 'react-native-element-dropdown';
import {Formik} from 'formik';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Edit from 'react-native-vector-icons/FontAwesome5';
import Trash from 'react-native-vector-icons/FontAwesome';

function SnacksList(props) {
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [payingAmount, setPayingAmount] = useState(0);
  const [data, setData] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState();
  const [selectedYear, setSelectedYear] = useState();
  const [detailsData, setDetailsData] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedRemarks, setSelectedRemarks] = useState();
  const [dataAccess, setDataAccess] = useState('');
  const [userRole, setUserRole] = useState('');
  const [isDeleteId, setIsDeleteId] = useState();
  const [deleteModal, setDeleteModal] = useState(false);

  const remarksInputRef = useRef(null);
  const amountInputRef = useRef(null);

  const amountDetails = detailsData[0];

  const intToBalanceAmt = parseInt(amountDetails?.balanceAmount);

  let valueOfTotal = 0;

  data.map(list => {
    valueOfTotal = valueOfTotal + parseInt(list?.amount);
  });

  const isFocused = useIsFocused();

  const monthsData = [
    {label: 'January', value: 'January'},
    {label: 'February', value: 'February'},
    {label: 'March', value: 'March'},
    {label: 'April', value: 'April'},
    {label: 'May', value: 'May'},
    {label: 'June', value: 'June'},
    {label: 'July', value: 'July'},
    {label: 'August', value: 'August'},
    {label: 'September', value: 'September'},
    {label: 'October', value: 'October'},
    {label: 'November', value: 'November'},
    {label: 'December', value: 'December'},
  ];

  const getYear = new Date().getFullYear();
  const pastYearsCount = 20;
  const yearsData = Array.from(
    new Array(20 + pastYearsCount),
    (val, index) => ({
      label: (getYear - pastYearsCount + index).toString(),
      value: (getYear - pastYearsCount + index).toString(),
    }),
  );

  function getMonthName(monthNumber) {
    const months = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    return months[monthNumber - 1];
  }

  // Function to get the current year and month
  const getCurrentYearAndMonth = () => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonthNumber = currentDate.getMonth() + 1; // Adding 1 to get the actual month number (1 to 12)
    const currentMonthName = getMonthName(currentMonthNumber);

    return {year: currentYear, month: currentMonthName};
  };

  // Call the getCurrentYearAndMonth function to get the current year and month
  const {year, month} = getCurrentYearAndMonth();
  const yearString = year.toString();

  const getSnacksDetails = value => {
    setIsLoading(true);
    Api.get('/api/v1/foodandsnacks/list', {
      params: {
        isTitle: 'snacks',
        month: selectedMonth ? selectedMonth : month,
        year: selectedYear ? selectedYear : yearString,
      },
    }).then(res => {
      const data = res?.data?.data;
      setData(data);
      getFoodandSnacksAmountDetails();
      setIsLoading(false);
      setRefreshing(false);
    });
  };

  const postFoodandSnacksAmount = values => {
    setOpenModal(false);
    setIsLoading(true);
    Api.post('/api/v1/foodandsnacks/create/amount', {
      totalAmount: valueOfTotal,
      payingAmount: payingAmount,
      remarks: selectedRemarks ? selectedRemarks : amountDetails?.remarks,
      isTitle: 'snacks',
      month: selectedMonth ? selectedMonth : month,
      year: selectedYear ? selectedYear : yearString,
    }).then(res => {
      getFoodandSnacksAmountDetails();
      getSnacksDetails();
      setIsLoading(false);
      setPayingAmount(0);
      if (res?.status == 200) {
        alert('Created');
      } else {
        alert('Updated');
      }
    });
  };

  const getFoodandSnacksAmountDetails = value => {
    setIsLoading(true);
    Api.get('/api/v1/foodandsnacks/get/amount', {
      params: {
        isTitle: 'snacks',
        month: selectedMonth ? selectedMonth : month,
        year: selectedYear ? selectedYear : year,
      },
    }).then(res => {
      const detailsData = res?.data?.getDetails;
      setDetailsData(detailsData);
      setIsLoading(false);
    });
  };

  const handleDelete = () => {
    Api.delete(`/api/v1/foodandsnacks/${isDeleteId}`).then(res => {
      setDeleteModal(false);
      alert('Deleted Successfully!!');
      getSnacksDetails();
    });
  };

  const header = [
    'Snacks Name',
    'Dealer',
    'Count',
    'Amt',
    'Date',
    'Edit',
    'Del',
  ];

  const noReportContent = [['No Reports To Display...!']];

  let snacksData = data?.map(list => {
    return [
      list?.name,
      list?.isDealer,
      list?.count,
      list?.amount,
      <View style={{alignItems: 'center', justifyContent: 'center'}}>
        <Text style={{fontSize: 9}}>
          {moment(list?.date).format('DD MMM YYYY')}
        </Text>
      </View>,
      <View>
        {userRole === 'super_admin' || dataAccess[0]?.foodAndSnacksEdit ? (
          <TouchableOpacity
            onPress={() => {
              props.navigation.navigate('fodd_snacks_edit', {
                data: list,
                type: 'snacks',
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
        {userRole === 'super_admin' || dataAccess[0]?.foodAndSnacksDelete ? (
          <TouchableOpacity
            onPress={() => {
              setDeleteModal(true);
              setIsDeleteId(list?.id);
            }}
            style={{alignItems: 'center', justifyContent: 'center'}}>
            <Trash name="trash" color={'#D22B2B'} size={15} />
          </TouchableOpacity>
        ) : (
          <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <Text>-</Text>
          </View>
        )}
      </View>,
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
    getSnacksDetails();
    getFoodandSnacksAmountDetails();
    return () => {
      setIsLoading(true);
    };
  }, [isFocused]);

  useEffect(() => {
    if (openModal && remarksInputRef.current) {
      remarksInputRef.current.blur();
    }
    if (openModal && amountInputRef.current) {
      amountInputRef.current.blur();
    }
  }, [openModal]);

  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={{flex: 1}}>
          {userRole === 'super_admin' ||
          dataAccess[0]?.foodAndSnacksView ||
          dataAccess[0]?.foodAndSnacksEdit ||
          dataAccess[0]?.foodAndSnacksDelete ? (
            <View style={{height: '100%'}}>
              <View style={{height: '62%', padding: 20, paddingTop: 10}}>
                <View>
                  <View
                    style={{
                      justifyContent: 'space-between',
                      flexDirection: 'row',
                      paddingBottom: 10,
                    }}>
                    <View style={{width: '46%'}}>
                      <Text style={styles.labels}>Select Month</Text>
                      <View style={styles.pickerSelectView}>
                        <Dropdown
                          style={styles.button1}
                          dropdownPosition="vertical"
                          placeholderStyle={styles.placeholderStyle1}
                          selectedTextStyle={styles.selectedTextStyle1}
                          itemTextStyle={styles.styleText}
                          inputSearchStyle={styles.inputSearchStyle}
                          containerStyle={styles.containerStyle}
                          iconStyle={styles.iconStyle1}
                          data={monthsData}
                          search
                          maxHeight={300}
                          labelField="label"
                          valueField="value"
                          placeholder="Select Category"
                          searchPlaceholder="Search..."
                          value={selectedMonth ? selectedMonth : month}
                          onChange={e => {
                            setSelectedMonth(e.value);
                          }}
                        />
                      </View>
                    </View>
                    <View style={{width: '46%'}}>
                      <Text style={styles.labels}>Select Year</Text>
                      <View style={styles.pickerSelectView}>
                        <Dropdown
                          style={styles.button1}
                          dropdownPosition="vertical"
                          placeholderStyle={styles.placeholderStyle1}
                          selectedTextStyle={styles.selectedTextStyle1}
                          itemTextStyle={styles.styleText}
                          inputSearchStyle={styles.inputSearchStyle}
                          containerStyle={styles.containerStyle}
                          iconStyle={styles.iconStyle1}
                          data={yearsData}
                          search
                          maxHeight={300}
                          labelField="label"
                          valueField="value"
                          placeholder="Select Category"
                          searchPlaceholder="Search..."
                          value={selectedYear ? selectedYear : yearString}
                          onChange={e => {
                            setSelectedYear(e.value);
                          }}
                        />
                      </View>
                    </View>
                  </View>
                  <View
                    style={{
                      width: '100%',
                      justifyContent: 'center',
                      alignItems: 'flex-end',
                      paddingBottom: 10,
                    }}>
                    <TouchableOpacity
                      style={{
                        backgroundColor: '#0D59A9',
                        width: '40%',
                        height: 35,
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: 5,
                        flexDirection: 'row',
                      }}
                      onPress={() => {
                        getSnacksDetails();
                        getFoodandSnacksAmountDetails();
                      }}>
                      <IconUser name="search" size={16} color={'#fff'} />
                      <Text
                        style={{
                          fontWeight: 'bold',
                          color: '#fff',
                          paddingLeft: 10,
                        }}>
                        Search
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={{height: '64%'}}>
                  <Table
                    borderStyle={{
                      borderWidth: 1,
                      borderColor: 'black',
                    }}>
                    <Row
                      data={header}
                      style={{backgroundColor: '#0D59A9'}}
                      height={24}
                      flexArr={[1.3, 1.3, 0.5, 0.5, 0.8, 0.5, 0.5]}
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
                            setRefreshing(true);
                            getSnacksDetails();
                            getFoodandSnacksAmountDetails();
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
                            snacksData?.length > 0
                              ? snacksData
                              : noReportContent
                          }
                          flexArr={
                            snacksData?.length > 0
                              ? [1.3, 1.3, 0.5, 0.5, 0.8, 0.5, 0.5]
                              : [1]
                          }
                          textStyle={{
                            textAlign: 'center',
                            fontSize: 11,
                            height: 20,
                            textAlignVertical: 'center',
                          }}
                        />
                      </TableWrapper>
                    </ScrollView>
                  </Table>
                </View>
              </View>
              <View style={{height: '38%', backgroundColor: '#dddddd'}}>
                <Formik
                  initialValues={{
                    payingAmount: '',
                    remarks: amountDetails?.remarks,
                  }}>
                  {({
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    values,
                    setFieldValue,
                  }) => (
                    <ScrollView keyboardShouldPersistTaps="handled">
                      <View
                        style={{
                          backgroundColor: '#fff',
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'center',
                          elevation: 2,
                          height: 26,
                        }}>
                        <Text>Total Amount </Text>
                        <Text style={{fontWeight: 'bold'}}>
                          : {valueOfTotal ? valueOfTotal : 0}
                        </Text>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-around',
                          paddingTop: 15,
                          width: '100%',
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            width: '40%',
                            paddingLeft: 10,
                          }}>
                          <Text
                            style={{
                              color: 'green',
                              fontSize: 14,
                              width: '50%',
                            }}>
                            Paid Amt{' '}
                          </Text>
                          <Text
                            style={{fontWeight: 'bold', width: '50%'}}
                            numberOfLines={1}>
                            :{' '}
                            {amountDetails?.paidAmount
                              ? amountDetails?.paidAmount
                              : 0}
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            width: '50%',
                            paddingRight: 10,
                          }}>
                          <Text
                            style={{color: 'red', fontSize: 14, width: '50%'}}>
                            Balance Amt{' '}
                          </Text>
                          <Text
                            style={{fontWeight: 'bold', width: '50%'}}
                            numberOfLines={1}>
                            :{' '}
                            {amountDetails?.balanceAmount
                              ? amountDetails?.balanceAmount
                              : valueOfTotal}
                          </Text>
                        </View>
                      </View>

                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          padding: 20,
                          paddingTop: 15,
                          paddingBottom: 10,
                        }}>
                        <Text style={styles.label}>Amount : </Text>
                        <TextInput
                          style={styles.inputStyle}
                          ref={amountInputRef}
                          placeholder="Enter Amount"
                          name="payingAmount"
                          onChangeText={e => {
                            const cleanedText = e.replace(/[,\.-]/g, '');
                            if (cleanedText > intToBalanceAmt) {
                              alert(
                                'Your Amount is exceed than Balance Amount',
                              );
                            } else if (cleanedText > valueOfTotal) {
                              alert('Your Amount is exceed than Total Amount');
                            } else {
                              setFieldValue('payingAmount', cleanedText);
                              setPayingAmount(cleanedText);
                            }
                          }}
                          value={
                            payingAmount && !payingAmount.startsWith('0')
                              ? payingAmount
                              : ''
                          }
                          keyboardType="numeric"
                        />
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          paddingLeft: 20,
                        }}>
                        <Text style={styles.label}>Remarks : </Text>
                        <View style={styles.SectionStyle}>
                          <Input
                            name="remarks"
                            ref={remarksInputRef}
                            onChangeText={e => {
                              handleChange('remarks')(e);
                              setSelectedRemarks(e);
                            }}
                            onBlur={handleBlur('remarks')}
                            value={values.remarks}
                            mode="outlined"
                            multiline
                            numberOfLines={3}
                            underlineColor="transparent"
                            style={styles.addressTextInput}
                            placeholder="Remarks"
                            placeholderTextColor="gray"
                            theme={{
                              roundness: 5,
                              colors: 'black',
                            }}
                          />
                        </View>
                      </View>
                      <View style={styles.createSectionStyle}>
                        <TouchableOpacity
                          style={styles.createButton}
                          onPress={() => {
                            if (
                              userRole === 'super_admin' ||
                              dataAccess[0]?.foodAndSnacksCreate
                            ) {
                              setOpenModal(true);
                            } else {
                              alert(
                                'You do not have permission to create or save ',
                              );
                            }
                          }}>
                          <Text style={styles.createButtonText}>Save</Text>
                        </TouchableOpacity>
                      </View>
                    </ScrollView>
                  )}
                </Formik>
              </View>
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

      <Modal
        animationType="fade"
        transparent={true}
        visible={openModal}
        onRequestClose={() => setOpenModal(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalViewAudio}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingBottom: 30,
                }}>
                <Text style={{fontWeight: 'bold', fontSize: 20}}>Details</Text>
              </View>
              <View>
                <View
                  style={{
                    flexDirection: 'row',
                    width: '100%',
                    paddingBottom: 20,
                  }}>
                  <Text style={{width: '40%'}}>Month</Text>
                  <Text style={{width: '10%'}}>:</Text>
                  <Text style={{fontWeight: 'bold', width: '50%'}}>
                    {selectedMonth ? selectedMonth : month}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    width: '100%',
                    paddingBottom: 20,
                  }}>
                  <Text style={{width: '40%'}}>Year</Text>
                  <Text style={{width: '10%'}}>:</Text>
                  <Text style={{fontWeight: 'bold', width: '50%'}}>
                    {selectedYear ? selectedYear : year}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    width: '100%',
                    paddingBottom: 20,
                  }}>
                  <Text style={{width: '40%'}}>Total Amount</Text>
                  <Text style={{width: '10%'}}>:</Text>
                  <Text style={{fontWeight: 'bold', width: '50%'}}>
                    {valueOfTotal ? valueOfTotal : 0}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    width: '100%',
                    paddingBottom: 20,
                  }}>
                  <Text style={{width: '40%'}}>Paid Amount</Text>
                  <Text style={{width: '10%'}}>:</Text>
                  <Text
                    style={{fontWeight: 'bold', width: '50%', color: 'green'}}>
                    {amountDetails?.paidAmount ? amountDetails?.paidAmount : 0}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    width: '100%',
                    paddingBottom: 20,
                  }}>
                  <Text style={{width: '40%'}}>Balance Amount</Text>
                  <Text style={{width: '10%'}}>:</Text>
                  <Text
                    style={{fontWeight: 'bold', width: '50%', color: 'red'}}>
                    {valueOfTotal}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    width: '100%',
                    paddingBottom: 20,
                  }}>
                  <Text style={{width: '40%'}}>Amount Paying</Text>
                  <Text style={{width: '10%'}}>:</Text>
                  <Text style={{fontWeight: 'bold', width: '50%'}}>
                    {payingAmount ? payingAmount : 0}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    width: '100%',
                    paddingBottom: 20,
                  }}>
                  <Text style={{width: '40%'}}>Remarks</Text>
                  <Text style={{width: '10%'}}>:</Text>
                  <Text style={{width: '50%'}}>
                    {selectedRemarks
                      ? selectedRemarks
                      : amountDetails?.remarks
                      ? amountDetails?.remarks
                      : '-'}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                  }}>
                  <TouchableOpacity
                    style={{
                      backgroundColor: 'gray',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: 40,
                      borderRadius: 5,
                      width: '40%',
                    }}
                    onPress={() => setOpenModal(false)}>
                    <Text style={{color: '#fff', fontWeight: 'bold'}}>
                      Cancel
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      backgroundColor: '#0D59A9',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: 40,
                      borderRadius: 5,
                      width: '40%',
                    }}
                    onPress={() => postFoodandSnacksAmount()}>
                    <Text style={{color: '#fff', fontWeight: 'bold'}}>
                      Submit
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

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

export default SnacksList;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '81%',
    marginLeft: 5,
    height: 40,
    padding: 10,
    flexDirection: 'row',
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    color: '#0D59A9',
  },
  labels: {
    fontWeight: '500',
    fontSize: 15,
    color: '#0D59A9',
  },
  addressTextInput: {
    width: '81%',
  },
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 0,
  },
  createButton: {
    backgroundColor: '#0D59A9',
    width: '50%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  createSectionStyle: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingTop: 0,
    paddingBottom: 10,
    justifyContent: 'center',
    alignItems: 'flex-end',
    height: '25%',
  },
  pickerSelectView: {
    width: '100%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 35,
    marginTop: 2,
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
  inputSearchStyle: {
    height: 45,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  containerStyle: {
    borderWidth: 0.5,
    borderColor: 'black',
    borderRadius: 5,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalViewAudio: {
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
    padding: 20,
    paddingTop: 10,
  },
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
