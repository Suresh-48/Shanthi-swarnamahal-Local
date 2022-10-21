import React, {useEffect, useState} from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import CancelIcon from 'react-native-vector-icons/Feather';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import {Formik} from 'formik';
import * as yup from 'yup';
import {HelperText} from 'react-native-paper';

export default function OutwardProductReport(props) {
  const [data, setData] = useState([]);
  const [productId, setProductId] = useState(
    props?.route?.params.product.productId._id,
  );
  const [openModal, setOpenModal] = useState(false);
  const [filterChange, setFilterChange] = useState(false);
  const [selectedFromDate, setSelectedFromDate] = useState('');
  const [isFromDatePickerVisible, setFromDatePickerVisibility] =
    useState(false);
  const [selectedToDate, setSelectedToDate] = useState('');
  const [isToDatePickerVisible, setToDatePickerVisibility] = useState(false);
  const [filterData, setFilterData] = useState([]);
  const [searchValue, setSearchValue] = useState('');

  const header = [
    'Date',
    'Product Name',
    'Sender Name',
    'Receiver Name',
    'Outward Product',
    'Balance Quantity',
  ];

  //From Date
  const showFromDatePicker = () => {
    setFromDatePickerVisibility(true);
  };

  const hideFromDatePicker = () => {
    setFromDatePickerVisibility(false);
  };

  const handleFromDateConfirm = date => {
    setSelectedFromDate(date);
    hideFromDatePicker();
  };

  //To Date
  const showToDatePicker = () => {
    setToDatePickerVisibility(true);
  };

  const hideToDatePicker = () => {
    setToDatePickerVisibility(false);
  };

  const handleToDateConfirm = date => {
    setSelectedToDate(date);
    hideToDatePicker();
  };

  const errorHandlingSchema = yup.object().shape({
    user: yup
      .string()
      .typeError('User is required')
      .required('User is required'),
    selectedFromDate: yup.string().required('From date is required'),
    selectedToDate: yup.string().required('To date is required'),
  });

  useEffect(() => {
    getOutwardData();
  }, []);

  const getOutwardData = () => {
    Api.get(`/api/v1/outward/product/report`, {
      params: {
        productId: productId,
      },
    }).then(res => {
      setData(res.data.productData);
      setFilterData(res.data.productData);
    });
  };

  const searchFilterFunction = text => {
    const newData = filterData.filter(item => {
      const itemData = `${item.productId?.productName.toUpperCase()} 
      ${item.date.toUpperCase()} 
      ${item.outwardQty}
       ${item.balanceQty}
        ${item.senderName.toUpperCase()}
         ${item.receiverName.toUpperCase()} 
      `;

      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setData(newData);
  };

  let productData = data?.map(list => {
    return [
      moment(list?.date).format('DD MMM YYYY'),
      list?.productId?.productName,
      list?.senderName,
      list?.receiverName,
      list?.outwardQty,
      list?.balanceQty,
    ];
  });

  return (
    <View style={styles.contentMain}>
      <View style={styles.filterMain}>
        <View style={styles.topSec}>
          <IconUser name="search" size={18} color={'#0D59A9'} />
          <TextInput
            placeholder="Search Product..."
            onChangeText={values => {
              searchFilterFunction(values);
              setSearchValue(values);
            }}
            value={searchValue}
            style={styles.textStyle}
          />
        </View>
      </View>
      <View style={styles.container}>
        <ScrollView keyboardShouldPersistTaps="handled">
          <Table borderStyle={{borderWidth: 1, borderColor: 'black'}}>
            <Row
              data={header}
              style={{backgroundColor: '#0D59A9'}}
              height={40}
              flexArr={[1, 1, 1, 1, 1, 1]}
              textStyle={{
                textAlign: 'center',
                fontSize: 12,
                color: '#fff',
                fontWeight: 'bold',
              }}
            />
            <TableWrapper
              style={{
                flexDirection: 'row',
              }}>
              <Rows
                data={productData}
                flexArr={[1, 1, 1, 1]}
                textStyle={{
                  textAlign: 'center',
                  fontSize: 11,
                  height: 40,
                  textAlignVertical: 'center',
                }}
              />
            </TableWrapper>
          </Table>
        </ScrollView>
      </View>
      <Modal
        animationType="fade"
        transparent={true}
        visible={openModal}
        onRequestClose={() => setOpenModal(false)}>
        <Formik
          initialValues={{
            user: '',
            selectedFromDate: '',
            selectedToDate: '',
          }}
          validationSchema={errorHandlingSchema}
          onSubmit={(values, {resetForm}) => {
            getEmployeeDataSearch(values, {resetForm});
          }}>
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            isValid,
            setFieldValue,
            touched,
          }) => (
            <View style={styles.centeredView}>
              <View style={styles.modalView}>
                <View style={styles.iconMainStyle}>
                  <View style={styles.filterCenterTextView}>
                    <Text style={styles.filterCenterText}>Apply Filter</Text>
                  </View>
                  <CancelIcon
                    name="x-circle"
                    size={30}
                    style={styles.iconStyle}
                    onPress={() => {
                      setOpenModal(false);
                      setFilterChange(false);
                    }}
                  />
                </View>
                <View style={{width: '100%', marginTop: 10}}>
                  <Text style={styles.label}>Select User</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Select User',
                        value: null,
                        color: 'gray',
                      }}
                      style={{placeholder: {color: 'gray'}}}
                      items={data?.map(list => ({
                        label: list?.userId?.name,
                        value: list?.userId?._id,
                      }))}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('user', itemValue);
                      }}
                      name="user"
                      useNativeAndroidPickerStyle={true}
                      value={values.user || ''}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.user}
                    style={styles.errorText}>
                    {touched.user && errors.user}
                  </HelperText>

                  <Text style={styles.label}>From Date</Text>
                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.inputStyle}
                      onPress={showFromDatePicker}>
                      <IconCalendar name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={
                          !selectedFromDate
                            ? {paddingLeft: 10, color: 'gray', fontSize: 15}
                            : {
                                paddingLeft: 10,
                                color: 'black',
                                fontSize: 15,
                              }
                        }>
                        {` ${
                          selectedFromDate
                            ? moment(selectedFromDate).format('DD MMM YYYY')
                            : 'Select From date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isFromDatePickerVisible}
                        mode="date"
                        onConfirm={handleFromDateConfirm}
                        onCancel={hideFromDatePicker}
                        value={(values.selectedFromDate = selectedFromDate)}
                      />
                    </TouchableOpacity>
                  </View>
                  <HelperText
                    type="error"
                    visible={!selectedFromDate ? errors.selectedFromDate : null}
                    style={styles.errorText}>
                    {touched.selectedFromDate && errors.selectedFromDate}
                  </HelperText>

                  <Text style={styles.label}>To Date</Text>
                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.inputStyle}
                      onPress={showToDatePicker}>
                      <IconCalendar name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={
                          !selectedToDate
                            ? {paddingLeft: 10, color: 'gray', fontSize: 15}
                            : {
                                paddingLeft: 10,
                                color: 'black',
                                fontSize: 15,
                              }
                        }>
                        {` ${
                          selectedToDate
                            ? moment(selectedToDate).format('DD MMM YYYY')
                            : 'Select To date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isToDatePickerVisible}
                        mode="date"
                        onConfirm={handleToDateConfirm}
                        onCancel={hideToDatePicker}
                        value={(values.selectedToDate = selectedToDate)}
                      />
                    </TouchableOpacity>
                  </View>
                  <HelperText
                    type="error"
                    visible={!selectedToDate ? errors.selectedToDate : null}
                    style={styles.errorText}>
                    {touched.selectedToDate && errors.selectedToDate}
                  </HelperText>

                  <View style={styles.modalContent}>
                    <TouchableOpacity
                      style={styles.cancelBtn}
                      onPress={() => {
                        setOpenModal(false);
                        setFilterChange(false);
                      }}>
                      <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.applyBtn}
                      onPress={handleSubmit}>
                      <Text style={styles.applyText}>Apply</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          )}
        </Formik>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  contentMain: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalContent: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 20,
  },
  cancelText: {color: 'black', fontSize: 15, fontWeight: 'bold'},
  applyText: {color: 'white', fontSize: 15, fontWeight: 'bold'},
  cancelBtn: {
    backgroundColor: '#E9EAF3',
    width: 80,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    marginRight: 10,
  },
  applyBtn: {
    backgroundColor: '#0D59A9',
    width: 80,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
  pickerSelectView: {
    width: '89%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 45,
    marginTop: 2,
  },
  filterMain: {
    padding: 15,
    height: 100,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  filterBtn: {
    backgroundColor: 'white',
    width: 50,
    height: 40,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {flex: 1, padding: 16, backgroundColor: '#fff'},
  wrapper: {
    flexDirection: 1,
  },
  centeredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
  },
  modalView: {
    width: 360,
    height: 410,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingTop: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  iconMainStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    borderBottomWidth: 0.5,
    borderBottomColor: 'gray',
    padding: 10,
    paddingTop: 0,
  },
  iconStyle: {
    backgroundColor: 'gray',
    borderRadius: 100,
    color: 'white',
  },
  filterCenterTextView: {
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    paddingLeft: 20,
  },
  filterCenterText: {
    fontSize: 18,
    fontWeight: 'bold',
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
  textStyle: {
    width: '90%',
    paddingLeft: 15,
  },
});
