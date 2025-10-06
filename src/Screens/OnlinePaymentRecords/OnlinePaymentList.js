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
import Trash from 'react-native-vector-icons/FontAwesome';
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
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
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
              <ScrollView
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}>
                <View>
                  <KeyboardAvoidingView enabled>
                    <View
                      style={{
                        flexDirection: 'row',
                        width: '100%',
                        justifyContent: 'space-between',
                      }}>
                      <View style={{width: '48%', paddingLeft: 20}}>
                        <Text style={style.label}>From Date</Text>
                        <TouchableOpacity
                          style={style.overallInputStyle}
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
                              ? style.overallInputStyle
                              : style.overallInputStyles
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

                    <View style={style.createSectionStyle}>
                      <TouchableOpacity
                        style={style.createButton}
                        onPress={handleSubmit}>
                        <Text style={styles.createButtonText}>Search</Text>
                      </TouchableOpacity>
                    </View>
                    {data?.map(list => (
                      <Card style={style.technicianCard} elevation={10}>
                        <View
                          style={{
                            justifyContent: 'center',
                            alignItems: 'flex-end',
                            paddingRight: 10,
                            paddingTop: 10,
                          }}>
                          <TouchableOpacity
                            onPress={e => {
                              setOpenDeleteModal(true);
                              setPaymentId(list?.id);
                            }}>
                            <Trash name="trash" color={'#D22B2B'} size={20} />
                          </TouchableOpacity>
                        </View>

                        <TouchableOpacity
                          style={style.cardBtn}
                          onPress={e => {
                            navigation.navigate('edit_online_payment', {
                              paymentDetails: list,
                            });
                          }}>
                          <View>
                            <Text style={style.cardLeftText}>Google Pay</Text>
                            <Text style={style.cardLeftText}>Phone Pay</Text>
                            <Text style={style.cardLeftText}>Debit Card</Text>
                            <Text style={style.cardLeftText}>Others</Text>
                            <Text style={style.cardLeftText}>Total</Text>
                            <Text style={style.cardLeftText}>Remarks</Text>
                          </View>
                          <View style={{padding: 10}}>
                            <Text style={style.colonStyle}> :</Text>
                            <Text style={style.colonStyle}> :</Text>
                            <Text style={style.colonStyle}> :</Text>
                            <Text style={style.colonStyle}> :</Text>
                            <Text style={style.colonStyle}> :</Text>
                            <Text style={style.colonStyle}> :</Text>
                          </View>
                          <View style={{width: '50%'}}>
                            <Text style={style.cardRightText} numberOfLines={1}>
                              {list?.googlePay}{' '}
                            </Text>
                            <Text style={style.cardRightText} numberOfLines={1}>
                              {list?.phonePay}
                            </Text>
                            <Text style={style.cardRightText} numberOfLines={1}>
                              {list?.debitCardNumber}
                            </Text>
                            <Text style={style.cardRightText}>
                              {list?.others}
                            </Text>
                            <Text style={style.cardRightText}>
                              {list?.total}
                            </Text>
                            <Text style={style.cardRightText} numberOfLines={1}>
                              {list?.remarks}
                            </Text>
                          </View>
                        </TouchableOpacity>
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
    paddingLeft: 10,
    borderRadius: 10,
    marginTop:0
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 0,
    color: '#0D59A9',
    marginBottom: 5,
  },
  overallInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 40,
    paddingLeft: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  overallInputStyles: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 40,
    paddingLeft: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'lightgrey',
  },
  createSectionStyle: {
    width: '100%',
    borderRadius: 15,
    paddingRight: 20,
    marginBottom:20,
    alignItems: 'flex-end',
  },
  createButton: {
    backgroundColor: '#0D59A9',
    width: 120,
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardBtn: {
    flexDirection: 'row',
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
});
