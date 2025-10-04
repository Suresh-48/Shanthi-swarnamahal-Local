import {Formik} from 'formik';
import moment from 'moment';
import React, {useEffect, useState, useRef, useMemo} from 'react';
import {
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  View,
} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Icon from 'react-native-vector-icons/FontAwesome';
import {Checkbox} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from '../../Api';
import {Dropdown} from 'react-native-element-dropdown';
import {Table, Row, TableWrapper, Rows} from 'react-native-table-component';
import BottomSheet, {BottomSheetView} from '@gorhom/bottom-sheet';

function HoardingsBill() {
  const [userRole, setUserRole] = useState('');
  const [dataAccess, setDataAccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [dealerId, setDealerId] = useState();
  const [dealerData, setDealerData] = useState([]);
  const [headerNameData, setHeaderNameData] = useState([]);
  const [isSelectAll, setIsSelectAll] = useState(false);
  const [selectedBillDate, setSelectedBillDate] = useState('');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isSelectSeperate, setIsSelectSeperate] = useState(false);
  const [isHeaderLoading, setIsHeaderLoading] = useState(false);
  const [dealerName, setDealerName] = useState();
  const [isSelectedMonth, setIsSelectedMonth] = useState();
  const [inactiveHeaderData, setInactiveHeaderData] = useState([]);
  const [isMonthDatePickerVisible, setMonthDatePickerVisibility] =
    useState(false);
  const [isActive, setIsActive] = useState(true);

  const isFocused = useIsFocused();

  const bottomSheetRef = useRef(null);

  const snapPoints = useMemo(() => [50, 290]);

  //Date
  const showMonthDatePicker = () => {
    setMonthDatePickerVisibility(true);
  };

  const handleMonthDateConfirm = date => {
    getHoardingHeaderDetails(date);
    getInactiveData(date);
    setIsSelectedMonth(date);
    hideMonthDatePicker();
  };

  const hideMonthDatePicker = () => {
    setMonthDatePickerVisibility(false);
  };

  //Dealer Dropdown List
  const dealearsList = dealerData?.map(item => ({
    label: item.agencyName,
    value: item.agencyName,
    id: item.id,
  }));

  //Bill Date
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    setSelectedBillDate(date);
    hideDatePicker();
  };

  // Adding Total Amount
  const getPendingTotalAmt = headerNameData?.filter(
    item => item.paymentStatus === 'Pending',
  );
  const addingData = getPendingTotalAmt?.reduce(
    (sum, item) => sum + item.totalRate,
    0,
  );

  //Getting Total Pending List Length
  const pendingHoardings = headerNameData?.filter(
    item => item.paymentStatus === 'Pending',
  );

  // Getting Selected Id's
  const selectedValues = headerNameData?.filter(product => product.isChecked);
  const selectedId = selectedValues?.map(x => x._id);

  // Getting only selected data's amount
  const getSelectedAmount = selectedValues?.reduce(
    (sum, item) => sum + item.totalRate,
    0,
  );

  const checkedValueChange = id => {
    let data = headerNameData?.map(item => {
      if (typeof id === 'string') {
        if (id === item?.headerId?.id && item.paymentStatus === 'Pending') {
          return {
            ...item,
            isChecked: !item.isChecked,
          };
        }
      } else if (typeof id === 'undefined') {
        return {...item, isChecked: false};
      } else {
        return {
          ...item,
          isChecked:
            typeof id === 'object'
              ? item.paymentStatus === 'Pending'
                ? true
                : false
              : item.isChecked === false
              ? true
              : false,
        };
      }
      return item;
    });
    if (pendingHoardings?.length === selectedId?.length) {
      setIsSelectAll(!isSelectAll);
    }
    setHeaderNameData(data);
  };

  const header = [
    'S.No',
    <View style={{justifyContent: 'center', alignItems: 'center'}}>
      <Checkbox
        disabled={dealerId ? false : true}
        status={
          pendingHoardings?.length === selectedId?.length
            ? 'checked'
            : 'unchecked'
        }
        uncheckedColor="black"
        onPress={() => {
          const pendingHoardingsIds = headerNameData
            .filter(item => item.paymentStatus === 'Pending')
            .map(item => item);
          if (!isSelectAll) {
            checkedValueChange(pendingHoardingsIds);
          } else {
            checkedValueChange();
          }
          setIsSelectAll(!isSelectAll);
        }}
      />
    </View>,
    'Date',
    'Header Name',
    'Size',
    'Amt',
    'Status',
  ];

  const header2 = ['S.No', 'Date', 'Header Name', 'Size', 'Amt', 'Status'];

  const headerDetails = headerNameData?.map((item, index) => {
    return [
      <Text style={{textAlign: 'center'}}>{index + 1}</Text>,
      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Checkbox
          disabled={item?.paymentStatus === 'Pending' ? false : true}
          status={
            item.paymentStatus === 'Paid'
              ? 'checked'
              : item.isChecked
              ? 'checked'
              : 'unchecked'
          }
          onPress={() => {
            setIsSelectSeperate(!isSelectSeperate);
            checkedValueChange(item?.headerId?.id);
          }}
        />
      </View>,
      <View>
        <Text
          style={{
            textAlign: 'center',
            fontSize: 10,
            color: 'black',
          }}>
          {moment(isSelectedMonth).format('MMM-YYYY')}
        </Text>
      </View>,
      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Text
          style={{
            fontSize: 10,
            color: 'black',
          }}>
          {item?.headerId?.hoardingsHeaderName}
        </Text>
      </View>,
      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Text
          style={{
            fontSize: 12,
            color: 'black',
          }}>
          {item?.flexWidth + 'x' + item?.flexHeight}
        </Text>
      </View>,
      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Text
          style={{
            fontSize: 10,
            color: 'black',
          }}>
          {item?.totalRate}
        </Text>
      </View>,

      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Text
          style={{
            fontWeight: 'bold',
            color: item?.paymentStatus === 'Pending' ? 'red' : 'green',
            fontSize: 10,
          }}>
          {item?.paymentStatus}
        </Text>
      </View>,
    ];
  });

  const inactiveHeaderDetails = inactiveHeaderData?.map((item, index) => {
    return [
      <Text style={{textAlign: 'center'}}>{index + 1}</Text>,
      <View>
        <Text
          style={{
            textAlign: 'center',
            fontSize: 10,
            color: 'red',
          }}>
          {moment(item?.date ? item?.date : isSelectedMonth).format('MMM-YYYY')}
        </Text>
      </View>,
      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Text
          style={{
            fontSize: 10,
            color: 'red',
          }}>
          {item?.headerId?.hoardingsHeaderName}
        </Text>
      </View>,
      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Text
          style={{
            fontSize: 12,
            color: 'red',
          }}>
          {item?.flexWidth + 'x' + item?.flexHeight}
        </Text>
      </View>,
      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Text
          style={{
            fontSize: 10,
            color: 'red',
          }}>
          {item?.totalRate}
        </Text>
      </View>,

      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Text
          style={{
            fontWeight: 'bold',
            color: 'red',
            fontSize: 10,
          }}>
          End
        </Text>
      </View>,
    ];
  });

  const noReportContent = [['No Records To Display...!']];

  const postBilldata = (values, {resetForm}) => {
    if (dealerId && isSelectedMonth) {
      const cashAmt = values.cashAmount ? parseInt(values.cashAmount) : 0;
      const balAmt = values.bankAmount ? parseInt(values.bankAmount) : 0;
      const totAmt = cashAmt + balAmt;
      const date = Date.now();
      const currentDate = moment(date).utc().format();
      if (selectedId?.length === 0) {
        alert('Please Select Atleaset a Hoarding!');
      } else {
        if (totAmt === getSelectedAmount) {
          setIsLoading(true);
          Api.post('/api/v1/hoardings/update/payment', {
            dealerId: dealerId,
            billDate: selectedBillDate ? selectedBillDate : currentDate,
            cashAmount: values.cashAmount,
            bankAmount: values.bankAmount,
            bankName: values.bankName,
            data: selectedId,
          }).then(res => {
            if (res.status === 201) {
              getHoardingHeaderDetails(isSelectedMonth);
              alert('Submitted Successfully!');
              resetForm({values: ''});
              setSelectedBillDate(Date.now());
            }
            setIsLoading(false);
          });
        } else if (totAmt > getSelectedAmount) {
          alert('Your Entered Amount is Greater than Selected Amount!');
        } else if (totAmt < getSelectedAmount) {
          alert('Your Entered Amount is Lesser than Selecetd Amount!');
        }
      }
    } else {
      alert('Please Select Dealer and Month!');
    }
  };

  const getAllMasterData = () => {
    setIsLoading(true);
    Api.get('/api/v1/master/').then(res => {
      const data = res?.data?.data;
      const hoardingDealer = data.filter(
        item => item.category === 'Hoarding Dealer',
      );
      setDealerData(hoardingDealer);
      setIsLoading(false);
    });
  };

  const getUpdateBillDatas = value => {
    Api.put(`/api/v1/hoardings/specific/header/dealer/update/${value.id}`).then(
      res => {
        const data = res.data;
      },
    );
  };

  const getHoardingHeaderDetails = value => {
    setIsHeaderLoading(true);
    Api.get('/api/v1/hoardings/specific/header/dealer', {
      params: {
        dealerId: dealerId,
        selectedMonth: value,
      },
    }).then(res => {
      const data = res?.data?.headerData;
      setHeaderNameData(data);
      setIsHeaderLoading(false);
    });
  };

  const getInactiveData = value => {
    setIsHeaderLoading(true);
    Api.get('/api/v1/hoardings/specific/header/dealer/inactive/list', {
      params: {
        dealerId: dealerId,
        selectedMonth: value ? value : isSelectedMonth,
      },
    }).then(res => {
      const data = res?.data?.headerData;
      setInactiveHeaderData(data);
      setIsHeaderLoading(false);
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
      getAllMasterData();
      setDealerId();
      setDealerName('');
      setHeaderNameData([]);
      setIsSelectedMonth('');
      setInactiveHeaderData([]);
      setIsActive(true);
    }
  }, [isFocused]);

  return (
    <View style={styles.mainDiv}>
      {userRole === 'super_admin' ||
      dataAccess[0]?.hoardingsCreate ||
      dataAccess[0]?.hoardingsView ? (
        <View style={{flex: 1}}>
          {isLoading ? (
            <View style={{flex: 1, justifyContent: 'center'}}>
              <ActivityIndicator size={38} color={'#0D59A9'} />
            </View>
          ) : (
            <View style={styles.secDiv}>
              <Formik
                validateOnBlur={false}
                initialValues={{
                  cashAmount: '',
                  bankAmount: '',
                  bankName: '',
                }}
                onSubmit={(values, {resetForm}) =>
                  postBilldata(values, {resetForm})
                }>
                {({handleChange, handleSubmit, values, setFieldValue}) => (
                  <View style={{height: '100%'}}>
                    <View
                      style={{
                        padding: 20,
                        paddingTop: 10,
                      }}>
                      <Text style={styles.label}>Dealer</Text>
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
                          data={dealearsList ? dealearsList : null}
                          search
                          maxHeight={300}
                          labelField="label"
                          valueField="value"
                          placeholder="Select Dealer"
                          searchPlaceholder="Search..."
                          value={dealerName}
                          onChange={e => {
                            setFieldValue('dealer', e.value);
                            setDealerName(e.value);
                            setDealerId(e.id);
                            setHeaderNameData([]);
                            setIsSelectedMonth('');
                            getUpdateBillDatas(e);
                            setInactiveHeaderData();
                            setHeaderNameData();
                          }}
                        />
                      </View>

                      <Text style={styles.label}>Select Month</Text>
                      <View style={styles.SectionStyle}>
                        <TouchableOpacity
                          style={styles.dateInputStyle}
                          onPress={showMonthDatePicker}>
                          <Icon name="calendar" size={22} color="#0D59A9" />
                          <Text
                            style={
                              !isSelectedMonth
                                ? {paddingLeft: 10, color: 'gray', fontSize: 15}
                                : {
                                    paddingLeft: 10,
                                    color: 'black',
                                    fontSize: 15,
                                  }
                            }>
                            {` ${
                              isSelectedMonth
                                ? moment(isSelectedMonth).format(' MMM - YYYY')
                                : 'Select Month'
                            }`}
                          </Text>
                          <DateTimePickerModal
                            isVisible={isMonthDatePickerVisible}
                            mode="date"
                            onConfirm={handleMonthDateConfirm}
                            onCancel={hideMonthDatePicker}
                            value={isSelectedMonth}
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                    <View
                      style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '10%',
                      }}>
                      <View
                        style={{
                          height: 45,
                          backgroundColor: '#dddddd',
                          width: '90%',
                          borderRadius: 5,
                          justifyContent: 'space-around',
                          alignItems: 'center',
                          flexDirection: 'row',
                          overflow: 'hidden',
                        }}>
                        <TouchableOpacity
                          onPress={() => {
                            setIsActive(true);
                          }}
                          style={[
                            styles.splitBtn,
                            {
                              backgroundColor: isActive ? '#0D59A9' : null,
                              elevation: isActive ? 5 : 0,
                            },
                          ]}>
                          <Text
                            style={{
                              fontWeight: '700',
                              color: isActive ? '#fff' : 'black',
                            }}>
                            Active Headers
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          onPress={() => {
                            setIsActive(false);
                            getInactiveData();
                          }}
                          style={[
                            styles.splitBtn,
                            {
                              backgroundColor: isActive ? null : '#0D59A9',
                              elevation: isActive ? 0 : 5,
                            },
                          ]}>
                          <Text
                            style={{
                              fontWeight: '700',
                              color: isActive ? 'black' : '#fff',
                            }}>
                            Inactive Headers
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>

                    <View
                      style={{
                        padding: 20,
                        paddingTop: 10,
                        paddingBottom: 0,
                      }}>
                      {isActive ? (
                        <View style={{height: '68%'}}>
                          <Table
                            borderStyle={{
                              borderWidth: 1,
                              borderColor: 'black',
                              height: '100%',
                            }}>
                            <Row
                              data={header}
                              style={{backgroundColor: '#dddddd'}}
                              height={30}
                              flexArr={[0.3, 0.4, 0.6, 1.2, 0.5, 0.5, 0.5]}
                              textStyle={{
                                textAlign: 'center',
                                fontSize: 11,
                                color: 'black',
                                fontWeight: 'bold',
                              }}
                            />
                            <ScrollView
                              keyboardShouldPersistTaps="handled"
                              showsVerticalScrollIndicator={false}>
                              {isHeaderLoading ? (
                                <View
                                  style={{
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                  }}>
                                  <ActivityIndicator
                                    size={38}
                                    color={'#0D59A9'}
                                  />
                                </View>
                              ) : (
                                <TableWrapper
                                  borderStyle={{borderWidth: 1}}
                                  style={{
                                    flexDirection: 'row',
                                  }}>
                                  <Rows
                                    style={{height: 30}}
                                    data={
                                      headerDetails?.length > 0
                                        ? headerDetails
                                        : noReportContent
                                    }
                                    flexArr={
                                      headerDetails?.length > 0
                                        ? [0.3, 0.4, 0.6, 1.2, 0.5, 0.5, 0.5]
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
                              )}
                            </ScrollView>
                          </Table>
                        </View>
                      ) : (
                        <View style={{height: '73%'}}>
                          <Table
                            borderStyle={{
                              borderWidth: 1,
                              borderColor: 'black',
                              height: '100%',
                            }}>
                            <Row
                              data={header2}
                              style={{backgroundColor: '#dddddd'}}
                              height={30}
                              flexArr={[0.3, 0.6, 1.2, 0.5, 0.5, 0.5]}
                              textStyle={{
                                textAlign: 'center',
                                fontSize: 11,
                                color: 'black',
                                fontWeight: 'bold',
                              }}
                            />
                            <ScrollView
                              keyboardShouldPersistTaps="handled"
                              showsVerticalScrollIndicator={false}>
                              {isHeaderLoading ? (
                                <View
                                  style={{
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                  }}>
                                  <ActivityIndicator
                                    size={38}
                                    color={'#0D59A9'}
                                  />
                                </View>
                              ) : (
                                <TableWrapper
                                  borderStyle={{borderWidth: 1}}
                                  style={{
                                    flexDirection: 'row',
                                  }}>
                                  <Rows
                                    style={{height: 30}}
                                    data={
                                      inactiveHeaderDetails?.length > 0
                                        ? inactiveHeaderDetails
                                        : noReportContent
                                    }
                                    flexArr={
                                      inactiveHeaderDetails?.length > 0
                                        ? [0.3, 0.6, 1.2, 0.5, 0.5, 0.5]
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
                              )}
                            </ScrollView>
                          </Table>
                        </View>
                      )}
                    </View>
                    {isActive ? (
                      <BottomSheet
                        ref={bottomSheetRef}
                        snapPoints={snapPoints}
                        // onChange={handleSheetChanges}
                      >
                        <BottomSheetView style={styles.contentContainer}>
                          <View
                            style={{
                              justifyContent: 'center',
                              alignItems: 'center',
                              width: '100%',
                            }}>
                            <View
                              style={{
                                backgroundColor: '#fff',
                                flexDirection: 'row',
                                alignItems: 'center',
                                elevation: 2,
                                height: '15%',
                                marginBottom: 10,
                                borderTopLeftRadius: 10,
                                borderTopRightRadius: 10,
                              }}>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  width: '50%',
                                  paddingLeft: 20,
                                }}>
                                <Text style={{fontWeight: 'bold'}}>
                                  Selected Amount :{' '}
                                </Text>
                                <Text
                                  style={{
                                    color: '#0D59A9',
                                  }}>
                                  {getSelectedAmount ? getSelectedAmount : 0}
                                </Text>
                              </View>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  width: '50%',
                                  paddingLeft: 10,
                                }}>
                                <Text style={{fontWeight: 'bold'}}>
                                  Total Amount :{' '}
                                </Text>
                                <Text> {addingData ? addingData : 0}</Text>
                              </View>
                            </View>

                            <View
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                paddingTop: 5,
                              }}>
                              <View
                                style={{
                                  width: '50%',
                                  padding: 20,
                                  paddingTop: 0,
                                  paddingBottom: 0,
                                }}>
                                <Text style={styles.label}>Bill Date</Text>
                                <View style={styles.SectionStyle}>
                                  <TouchableOpacity
                                    style={styles.inputStyle}
                                    onPress={showDatePicker}>
                                    <Icon
                                      name="calendar"
                                      size={20}
                                      color="#0D59A9"
                                    />
                                    <Text
                                      style={{
                                        paddingLeft: 10,
                                        color: 'black',
                                        fontSize: 15,
                                      }}>
                                      {` ${
                                        selectedBillDate
                                          ? moment(selectedBillDate).format(
                                              'DD MMM YYYY',
                                            )
                                          : moment(Date.now()).format(
                                              'DD MMM YYYY',
                                            )
                                      }`}
                                    </Text>
                                    <DateTimePickerModal
                                      isVisible={isDatePickerVisible}
                                      mode="date"
                                      onConfirm={handleDateConfirm}
                                      onCancel={hideDatePicker}
                                      maximumDate={Date.now()}
                                    />
                                  </TouchableOpacity>
                                </View>
                              </View>

                              <View
                                style={{
                                  width: '50%',
                                  padding: 20,
                                  paddingTop: 0,
                                  paddingBottom: 0,
                                }}>
                                <Text style={styles.label}> Cash Amount</Text>
                                <TextInput
                                  style={styles.textInputBoxStyleDis}
                                  placeholder="Enter Cash Amount"
                                  name="cashAmount"
                                  onChangeText={e => {
                                    handleChange('cashAmount')(e);
                                  }}
                                  value={values.cashAmount}
                                  keyboardType="numeric"
                                />
                              </View>
                            </View>

                            <View
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                paddingTop: 15,
                              }}>
                              <View
                                style={{
                                  width: '50%',
                                  padding: 20,
                                  paddingTop: 0,
                                  paddingBottom: 0,
                                }}>
                                <Text style={styles.label}> Bank Amount</Text>
                                <TextInput
                                  style={styles.textInputBoxStyleDis}
                                  placeholder="Enter Bank Amount"
                                  onChangeText={e => {
                                    handleChange('bankAmount')(e);
                                  }}
                                  value={values.bankAmount}
                                  keyboardType="numeric"
                                />
                              </View>

                              <View
                                style={{
                                  width: '50%',
                                  padding: 20,
                                  paddingTop: 0,
                                  paddingBottom: 0,
                                }}>
                                <Text style={styles.label}> Bank Name</Text>
                                <TextInput
                                  style={styles.textInputBoxStyleDis}
                                  placeholder="Enter Bank Name"
                                  name="bankName"
                                  onChangeText={e => {
                                    handleChange('bankName')(e);
                                  }}
                                  value={values.bankName}
                                />
                              </View>
                            </View>

                            <View
                              style={{
                                width: '100%',
                                alignItems: 'center',
                                paddingBottom: 10,
                              }}>
                              <TouchableOpacity
                                disabled={
                                  userRole === 'super_admin' ||
                                  dataAccess[0]?.hoardingsCreate
                                    ? false
                                    : true
                                }
                                style={[
                                  styles.createButton,
                                  {
                                    backgroundColor:
                                      userRole === 'super_admin' ||
                                      dataAccess[0]?.hoardingsCreate
                                        ? '#0D59A9'
                                        : 'gray',
                                  },
                                ]}
                                onPress={handleSubmit}>
                                <Text style={styles.createButtonText}>
                                  {userRole === 'super_admin' ||
                                  dataAccess[0]?.hoardingsCreate
                                    ? 'Submit'
                                    : 'No Permission to Create!'}
                                </Text>
                              </TouchableOpacity>
                            </View>
                          </View>
                        </BottomSheetView>
                      </BottomSheet>
                    ) : null}
                  </View>
                )}
              </Formik>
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
  );
}

export default HoardingsBill;

const styles = StyleSheet.create({
  mainDiv: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  secDiv: {flex: 1},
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
    height: 40,
    marginTop: 2,
    marginBottom: 20,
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
  containerStyle: {
    borderWidth: 0.5,
    borderColor: 'black',
    borderRadius: 5,
  },
  SectionStyle: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 5,
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 35,
    padding: 5,
    flexDirection: 'row',
  },
  textInputBoxStyleDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 35,
    padding: 5,
    paddingLeft: 10,
    backgroundColor: 'white',
    color: 'black',
    marginRight: 20,
  },
  createButton: {
    backgroundColor: '#0D59A9',
    width: '80%',
    height: 35,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  dateInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#dddddd',
    paddingTop: 25,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  splitBtn: {
    height: '90%',
    width: '40%',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
