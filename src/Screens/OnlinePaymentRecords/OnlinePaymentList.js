import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Image,
  Modal,
  ActivityIndicator,
} from 'react-native';
import {
  TextInput as Input,
  HelperText,
  Card,
  Paragraph,
  List,
} from 'react-native-paper';
import moment from 'moment';
import Icon from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import * as yup from 'yup';
import {Formik} from 'formik';
import {styles} from '../../CascadingStyleSheet/commonStyles';
import IconUser from 'react-native-vector-icons/FontAwesome';
import CancelIcon from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Edit from 'react-native-vector-icons/Foundation';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';

const errorHandlingSchema = yup.object().shape({
  fromDate: yup.string().required('From date is required'),
  toDate: yup.string().required('To date is required'),
});

function OnlinePaymentList({navigation}) {
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [fromDate, setFromDate] = useState('');
  const [datePickerVisible, setDatePickerVisisble] = useState(false);
  const [toDate, setToDate] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [filterData, setFilterData] = useState([]);
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filterChange, setFilterChange] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [paymentId, setPaymentId] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const isFocused = useIsFocused();

  const getAllPayment = () => {
    setIsLoading(true);
    Api.get('/api/v1/online/payment').then(
      res => setData(res?.data?.data?.data),
      setIsLoading(false),
    );
  };

  useEffect(() => {
    getAllPayment();
  }, [isFocused]);

  const submit = (values, {resetForm}) => {
    // const startDates = moment(fromDate).tz('Asia/Kolkata').format('ll');
    // const endDates = moment(toDate).tz('Asia/Kolkata').format('ll');
    // var startDate = new Date(startDates);
    // var endDate = new Date(endDates);
    // startDate.setDate(startDate.getDate() + 1);
    // endDate.setDate(endDate.getDate() + 1);
    // let x = data?.filter(x => x?.date <= '30 Mar 2023');
    // setData(x);
    Api.get('/api/v1/online/payment/date/filter', {
      params: {
        fromDate: values.fromDate,
        toDate: values.toDate,
      },
    }).then(res => setData(res.data.filter));
  };

  const showDatePicker = () => {
    setDatePickerVisibility(true); 
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    setFromDate(date);
    hideDatePicker();
  };

  const showedDatePicker = () => {
    setDatePickerVisisble(true);
  };

  const hidedDatePicker = () => {
    setDatePickerVisisble(false);
  };

  const handledDateConfirm = date => {
    setToDate(date);
    hidedDatePicker();
  };

  // const searchFilterFunction = text => {
  //   // const newData = filterData.filter(item => {
  //   //   const itemData = `${item._id.empName.toUpperCase()} ${item._id.empId.toUpperCase()}`;
  //   //   const textData = text.toUpperCase();
  //   //   return itemData.indexOf(textData) > -1;
  //   // });
  //   // setData(newData);
  // };

  const deletePayment = id => {
    Api.delete(`/api/v1/online/payment/${id}`).then(res => {
      alert('Payment Detail deleted successfully');
      getAllPayment();
    });
  };

  return (
    <View style={styles.mainDiv}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <Formik
          initialValues={{
            fromDate: '',
            toDate: '',
          }}
          validationSchema={errorHandlingSchema}
          onSubmit={(values, {resetForm}) => {
            submit(values, {resetForm});
          }}>
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            resetForm,
            isValid,
            setFieldValue,
            touched,
          }) => (
            <View style={styles.topView}>
              <ScrollView keyboardShouldPersistTaps="handled">
                <View>
                  <KeyboardAvoidingView enabled>
                    <View style={style.filterMain}>
                      <View style={style.topSec}>
                        <IconUser name="search" size={18} color={'#0D59A9'} />
                        <TextInput
                          placeholder="Search By Name Or ID"
                          style={style.textStyle}
                          onChangeText={values => {
                            searchFilterFunction(values);
                            setSearchValue(values);
                          }}
                          value={searchValue}
                        />
                      </View>
                      <TouchableOpacity
                        style={style.filterBtn}
                        onPress={() => {
                          // setFilterChange(true);
                          // setOpenModal(true);
                        }}>
                        {filterChange ? (
                          <IconUser name="filter" size={28} color={'#0D59A9'} />
                        ) : (
                          <CancelIcon
                            name="filter"
                            size={25}
                            color={'#0D59A9'}
                          />
                        )}
                      </TouchableOpacity>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        width: '100%',
                        justifyContent: 'space-between',
                        paddingBottom: 10,
                      }}>
                      <View style={{width: '48%', paddingLeft: 20}}>
                        <Text style={style.label}>From Date</Text>
                        <TouchableOpacity
                          style={styles.overallInputStyle}
                          onPress={showDatePicker}>
                          <Icon name="calendar" size={22} color="#0D59A9" />
                          <Text
                            style={
                              !fromDate
                                ? {
                                    paddingLeft: 10,
                                    color: 'gray',
                                    fontSize: 15,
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
                                : 'From Date'
                            }`}
                          </Text>
                          <DateTimePickerModal
                            isVisible={isDatePickerVisible}
                            mode="date"
                            onConfirm={handleDateConfirm}
                            onCancel={hideDatePicker}
                            value={(values.fromDate = fromDate)}
                            maximumDate={new Date()}
                          />
                        </TouchableOpacity>

                        <HelperText
                          type="error"
                          visible={!fromDate ? errors.fromDate : null}
                          style={styles.errorText}>
                          {touched.fromDate && errors.fromDate}
                        </HelperText>
                      </View>
                      <View style={{width: '48%', paddingRight: 20}}>
                        <Text style={style.label}>To Date</Text>
                        <TouchableOpacity
                          style={
                            fromDate
                              ? styles.overallInputStyle
                              : styles.overallInputStyles
                          }
                          onPress={showedDatePicker}
                          disabled={fromDate ? false : true}>
                          <Icon name="calendar" size={22} color="#0D59A9" />
                          <Text
                            style={
                              !toDate
                                ? {
                                    paddingLeft: 10,
                                    color: 'gray',
                                    fontSize: 15,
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
                                : 'To Date'
                            }`}
                          </Text>
                          <DateTimePickerModal
                            isVisible={datePickerVisible}
                            mode="date"
                            onConfirm={handledDateConfirm}
                            onCancel={hidedDatePicker}
                            value={(values.toDate = toDate)}
                            maximumDate={new Date()}
                            minimumDate={fromDate}
                          />
                        </TouchableOpacity>
                        <HelperText
                          type="error"
                          visible={!toDate ? errors.toDate : null}
                          style={styles.errorText}>
                          {touched.toDate && errors.toDate}
                        </HelperText>
                      </View>
                    </View>

                    <View style={styles.createSectionStyle}>
                      <TouchableOpacity
                        style={styles.createButton}
                        onPress={handleSubmit}>
                        <Text style={styles.createButtonText}>Search</Text>
                      </TouchableOpacity>
                    </View>
                    {data?.map(list => (
                      <Card style={style.technicianCard} elevation={10}>
                        <View style={{alignItems: 'flex-end'}}>
                          <View style={{flexDirection: 'row'}}>
                            <Edit
                              name="page-edit"
                              size={24}
                              color={'#0D59A9'}
                              onPress={e => {
                                navigation.navigate('edit_online_payment', {
                                  paymentDetails: list,
                                });
                              }}
                            />

                            <MaterialCommunityIcons
                              name="delete"
                              size={25}
                              color={'#bc544b'}
                              onPress={e => {
                                setOpenDeleteModal(true);
                                setPaymentId(list?.id);
                              }}
                            />
                          </View>
                        </View>
                        <Paragraph style={style.detailText} numberOfLines={1}>
                          From Date : {list?.billDate}
                        </Paragraph>
                        {/* <Paragraph style={style.detailText} numberOfLines={1}>
                          To Date : {list?.toDate}
                        </Paragraph> */}
                        <Paragraph style={style.detailText} numberOfLines={1}>
                          Google Pay : {list?.googlePay}
                        </Paragraph>
                        <Paragraph style={style.detailText} numberOfLines={1}>
                          Phone Pay : {list?.phonePay}
                        </Paragraph>
                        <Paragraph style={style.detailText} numberOfLines={1}>
                          Debit Card : {list?.debitCardNumber}
                        </Paragraph>
                        <Paragraph style={style.detailText} numberOfLines={1}>
                          Others : {list?.others}
                        </Paragraph>
                        <Paragraph style={style.detailText} numberOfLines={1}>
                          Total : {list?.total}
                        </Paragraph>
                        <Paragraph style={style.detailText} numberOfLines={1}>
                          Ramarks : {list?.remarks}
                        </Paragraph>
                      </Card>
                    ))}
                  </KeyboardAvoidingView>
                </View>
              </ScrollView>
            </View>
          )}
        </Formik>
      )}
      <Modal animationType="slide" transparent={true} visible={openDeleteModal}>
        <View style={style.centeredViewAudio}>
          <View style={style.modalViewAudio}>
            <Text style={{color: 'black', fontSize: 18, fontWeight: 'bold'}}>
              Are you sure want to Delete this Payment Details?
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
                  setOpenDeleteModal(false);
                  deletePayment(paymentId);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* <Modal
        animationType="slide"
        transparent={true}
        visible={modalOpen}
        onRequestClose={() => setModalOpen(false)}>
        <View style={style.centeredViewAudio}>
          <View style={style.modalViewAudio}>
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
                  setModalOpen(false);
                  // openCamera();
                  // setLaunchModalOpen(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Edit</Text>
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
                  setOpenDeleteModal(true);
                  // setLaunchModalOpen(false);
                  setModalOpen(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal> */}
    </View>
  );
}

export default OnlinePaymentList;

const style = StyleSheet.create({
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
  detailText: {
    fontWeight: '500',
    fontSize: 15,
  },
  technicianCard: {
    margin: 20,
    padding: 15,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 0,
    color: '#0D59A9',
    marginBottom: 5,
  },
  filterMain: {
    padding: 20,
    paddingTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topSec: {
    backgroundColor: 'white',
    width: '82%',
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
  filterBtn: {
    backgroundColor: 'white',
    width: 50,
    height: 45,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
