import {useIsFocused} from '@react-navigation/native';
import {Formik} from 'formik';
import React, {useEffect, useRef, useState} from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
} from 'react-native';
import * as yup from 'yup';
import Api from '../../Api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Dropdown} from 'react-native-element-dropdown';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import Icon from 'react-native-vector-icons/FontAwesome';

export default function FoodAndSnacksEdit(props) {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState(props?.route?.params?.data);
  const [isType, setIsType] = useState(props?.route?.params?.type);
  const [isDealerName, setIsDealerName] = useState(
    props?.route?.params?.dealerName,
  );
  const [openModel, setOpenModel] = useState(false);
  const [categoryName, setCategoryName] = useState('');
  const [categoryNameData, setCategoryNameData] = useState([]);
  const [userRole, setUserRole] = useState('');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [date, setDate] = useState();

  //Date

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    setDate(date);
    hideDatePicker();
  };

  const staticData = [{categoryName: 'Create New Category'}];

  const concatData = staticData.concat(categoryNameData);

  // Food datas
  const foodDealerCategoryData = concatData
    .filter(item => item.isDealer === 'foodDealer')
    .map(item => ({
      label: item?.categoryName,
      value: item?.categoryName,
      item: item,
    }));

  foodDealerCategoryData.unshift({
    label: 'Create New Dealer',
    value: 'Create New Dealer',
    item: null,
    bold: true,
  });

  const foodCategoryData = concatData
    .filter(item => item.isTitle === 'food')
    .map(item => ({
      label: item?.categoryName,
      value: item?.categoryName,
      item: item,
    }));

  foodCategoryData.unshift({
    label: 'Create New Food Name',
    value: 'Create New Food Name',
    item: null,
    bold: true,
  });

  // Snacks Datas
  const snacksDealerCategoryData = concatData
    .filter(item => item.isDealer === 'snacksDealer')
    .map(item => ({
      label: item?.categoryName,
      value: item?.categoryName,
      item: item,
    }));

  snacksDealerCategoryData.unshift({
    label: 'Create New Dealer',
    value: 'Create New Dealer',
    item: null,
    bold: true,
  });

  const snacksCategoryData = concatData
    .filter(item => item.isTitle === 'snacks')
    .map(item => ({
      label: item?.categoryName,
      value: item?.categoryName,
      item: item,
    }));

  snacksCategoryData.unshift({
    label: 'Create New Snacks Name',
    value: 'Create New Snacks Name',
    item: null,
    bold: true,
  });

  // Tea Datas
  const teaDealerCategoryData = concatData
    .filter(item => item.isDealer === 'teaDealer')
    .map(item => ({
      label: item?.categoryName,
      value: item?.categoryName,
      item: item,
    }));

  teaDealerCategoryData.unshift({
    label: 'Create New dealer',
    value: 'Create New dealer',
    item: null,
    bold: true,
  });

  const teaCategoryData = concatData
    .filter(item => item.isTitle === 'tea')
    .map(item => ({
      label: item?.categoryName,
      value: item?.categoryName,
      item: item,
    }));

  teaCategoryData.unshift({
    label: 'Create New Name',
    value: 'Create New Name',
    item: null,
    bold: true,
  });

  const renderDropdownItem = item => {
    return (
      <View
        style={{
          backgroundColor: item.bold ? '#dddddd' : '#fff',
          justifyContent: item.bold ? 'center' : 'flex-start',
          alignItems: item.bold ? 'center' : 'flex-start',
        }}>
        <Text
          style={{
            fontWeight: item.bold ? 'bold' : 'normal',
            padding: item.bold ? 15 : 20,
            paddingBottom: 10,
            fontSize: 14,
          }}>
          {item.label}
        </Text>
      </View>
    );
  };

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
    const getDate = date ? date : currentDate;
    const currentYear = getDate.getFullYear();
    const currentMonthNumber = getDate.getMonth() + 1; // Adding 1 to get the actual month number (1 to 12)
    const currentMonthName = getMonthName(currentMonthNumber);

    return {year: currentYear, month: currentMonthName};
  };

  // Call the getCurrentYearAndMonth function to get the current year and month
  const {year, month} = getCurrentYearAndMonth();

  const foodFormikRef = useRef(null);

  const isFocused = useIsFocused();

  const foodValidate = yup.object().shape({
    categoryName: yup.string().required('Required'),
    count: yup.string().required('Required'),
    amount: yup.string().required('Required'),
  });

  const foodAndSnacksUpdate = async values => {
    setIsLoading(true);
    const userId = await AsyncStorage.getItem('userId');
    Api.put(`/api/v1/foodandsnacks/${data?.id}`, {
      month: month,
      year: year,
      userId: userId,
      name: values?.categoryName,
      count: values?.count,
      amountPerProduct: values?.amount,
      date: date ? date : data?.date,
    }).then(res => {
      setIsLoading(false);
      alert('Updated Successfully!!');
      props.navigation.goBack();
    });
  };

  const submitFoodAndSnacksCategory = () => {
    Api.post('/api/v1/foodandsnacks/category/name', {
      categoryName: categoryName,
      isTitle:
        isType === 'food'
          ? 'food'
          : isType === 'snacks'
          ? 'snacks'
          : isType === 'tea'
          ? 'tea'
          : '',
    }).then(res => {
      getFoodAndSnacksCategoryName();
      alert(res?.data?.message);
      setOpenModel(false);
    });
  };

  const getFoodAndSnacksCategoryName = () => {
    Api.get('/api/v1/foodandsnacks/category/name').then(res => {
      const data = res?.data?.data?.data || [];
      setCategoryNameData(data);
      setCategoryName('');
    });
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const userRole = await AsyncStorage.getItem('role');
        setUserRole(userRole);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
    if (isFocused) {
      getFoodAndSnacksCategoryName();
    }
    return () => {
      foodFormikRef.current.resetForm();
    };
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={styles.secView}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <View style={{flex: 1, marginBottom: 50}}>
              <Formik
                validateOnBlur={false}
                innerRef={foodFormikRef}
                initialValues={{
                  categoryName: data?.name,
                  count: data?.count,
                  date: data?.date,
                  amount: data?.amountPerProduct,
                  dealerName: isDealerName,
                }}
                onSubmit={(values, {resetForm}) =>
                  foodAndSnacksUpdate(values, {resetForm})
                }
                validationSchema={foodValidate}>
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
                  <View style={{flex: 1}}>
                    <KeyboardAvoidingView enabled>
                      <View>
                        <View style={styles.headLabel}>
                          <Text style={styles.headText}>
                            {isType === 'food'
                              ? 'Food'
                              : isType === 'snacks'
                              ? 'Snacks'
                              : isType === 'tea'
                              ? 'Tea'
                              : ''}
                          </Text>
                        </View>

                        <Text style={[styles.label, {paddingTop: 10}]}>
                          Dealer
                        </Text>
                        <View
                          style={[styles.pickerSelectView, {width: '100%'}]}>
                          <Dropdown
                            disable={true}
                            style={[
                              styles.button1,
                              {backgroundColor: '#dddddd'},
                            ]}
                            dropdownPosition="vertical"
                            placeholderStyle={styles.placeholderStyle1}
                            selectedTextStyle={styles.selectedTextStyle1}
                            itemTextStyle={styles.styleText}
                            inputSearchStyle={styles.inputSearchStyle}
                            containerStyle={styles.containerStyle}
                            iconStyle={styles.iconStyle1}
                            data={
                              teaDealerCategoryData
                                ? teaDealerCategoryData
                                : null
                            }
                            search
                            maxHeight={500}
                            labelField="label"
                            valueField="value"
                            placeholder="Select Dealer"
                            searchPlaceholder="Search..."
                            value={values.dealerName}
                            renderItem={renderDropdownItem}
                            onChange={e => {
                              setIsTitle();
                              if (e.value === 'Create New dealer') {
                                setOpenModel(true);
                                setIsDealer('teaDealer');
                              } else {
                                setFieldValue('dealerName', e.label);
                                setIsDealer('teaDealer');
                              }
                            }}
                          />
                        </View>
                        {/* <Text
                            type="error"
                            visible={errors.dealerName}
                            style={styles.errorText}>
                            {touched.dealerName && errors.dealerName}
                          </Text> */}

                        <Text style={styles.label}>Date</Text>
                        <View style={styles.panSectionStyle}>
                          <TouchableOpacity
                            style={styles.dateInputStyle}
                            onPress={showDatePicker}>
                            <Icon name="calendar" size={22} color="#0D59A9" />
                            <Text
                              style={
                                !date
                                  ? {
                                      paddingLeft: 10,
                                      color: 'black',
                                      fontSize: 15,
                                    }
                                  : {
                                      paddingLeft: 10,
                                      color: 'black',
                                      fontSize: 15,
                                    }
                              }>
                              {` ${
                                date
                                  ? moment(date).format('DD MMM YYYY')
                                  : data.date
                                  ? moment(data.date).format('DD MMM YYYY')
                                  : 'Date'
                              }`}
                            </Text>
                            <DateTimePickerModal
                              isVisible={isDatePickerVisible}
                              mode="date"
                              onConfirm={handleDateConfirm}
                              onCancel={hideDatePicker}
                              value={values.date}
                              maximumDate={new Date()}
                              minimumDate={
                                userRole === 'super_admin' ? null : new Date()
                              }
                            />
                          </TouchableOpacity>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            width: '100%',
                          }}>
                          <View style={{width: '50%'}}>
                            <Text style={styles.label}>
                              {isType === 'food'
                                ? 'Food Name'
                                : isType === 'snacks'
                                ? 'Snacks Name'
                                : isType === 'tea'
                                ? 'Tea Name'
                                : ''}
                            </Text>
                            {/* <View style={styles.SectionStyle}>
                              <TextInput
                                name="name"
                                onChangeText={handleChange('name')}
                                onBlur={handleBlur('name')}
                                value={values.name}
                                style={styles.nameInputStyle}
                                placeholder="Name"
                              />
                            </View> */}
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
                                data={
                                  isType === 'food'
                                    ? foodCategoryData
                                    : isType === 'snacks'
                                    ? snacksCategoryData
                                    : isType === 'tea'
                                    ? teaCategoryData
                                    : null
                                }
                                search
                                maxHeight={500}
                                labelField="label"
                                valueField="value"
                                placeholder="Select Category"
                                searchPlaceholder="Search..."
                                value={values.categoryName}
                                renderItem={renderDropdownItem}
                                onChange={e => {
                                  if (e.value === 'Create New Category') {
                                    setOpenModel(true);
                                  } else {
                                    setFieldValue('categoryName', e.label);
                                  }
                                }}
                              />
                            </View>
                            <Text
                              type="error"
                              visible={errors.name}
                              style={styles.errorText}>
                              {touched.name && errors.name}
                            </Text>
                          </View>

                          <View style={{width: '25%'}}>
                            <Text style={styles.label}>Count</Text>
                            <View style={styles.SectionStyleCount}>
                              <TextInput
                                name="foodCount"
                                onChangeText={handleChange('count')}
                                onBlur={handleBlur('count')}
                                value={values.count}
                                style={styles.countInputStyle}
                                placeholder="Count"
                                keyboardType="numeric"
                              />
                            </View>
                            <Text
                              type="error"
                              visible={errors.count}
                              style={styles.errorText}>
                              {touched.count && errors.count}
                            </Text>
                          </View>

                          <View style={{width: '25%'}}>
                            <Text style={styles.label}>Amount</Text>
                            <View style={styles.SectionStyleAmt}>
                              <TextInput
                                name="amount"
                                onChangeText={text => {
                                  // Remove commas and dots from the input
                                  const cleanedText = text.replace(
                                    /[,\.]/g,
                                    '',
                                  );
                                  handleChange('amount')(cleanedText);
                                }}
                                onBlur={handleBlur('amount')}
                                value={values.amount}
                                style={styles.countInputStyle}
                                placeholder="Amt"
                                keyboardType="numeric"
                              />
                            </View>
                            <Text
                              type="error"
                              visible={errors.amount}
                              style={styles.errorText}>
                              {touched.amount && errors.amount}
                            </Text>
                          </View>
                        </View>
                        <View style={styles.createSectionStyle}>
                          <TouchableOpacity
                            style={styles.createButton}
                            onPress={handleSubmit}>
                            <Text style={styles.createButtonText}>
                              Save Changes
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </KeyboardAvoidingView>
                  </View>
                )}
              </Formik>
            </View>
          </ScrollView>
        </View>
      )}

      <Modal
        animationType="slide"
        transparent={true}
        visible={openModel}
        onRequestClose={() => {
          setOpenModel(false);
        }}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={styles.txtLabel}>Category</Text>
            <TextInput
              style={styles.inputStyleDis}
              placeholder="Enter Category Name"
              name="createHeader"
              value={categoryName}
              onChangeText={e => setCategoryName(e)}
            />
            <View style={styles.modView}>
              <TouchableOpacity
                style={styles.modBtn1}
                onPress={() => {
                  setOpenModel(false);
                  setCategoryName('');
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modBtn2}
                onPress={() => submitFoodAndSnacksCategory()}>
                <Text style={styles.modTxt}>Create</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  secView: {
    flex: 1,
    padding: 20,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    color: '#0D59A9',
    paddingTop: 20,
  },
  headLabel: {
    backgroundColor: '#0D59A9',
    height: 45,
    width: '100%',
    justifyContent: 'center',
    paddingLeft: 10,
  },
  headText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  SectionStyle: {
    width: '90%',
  },
  SectionStyleCount: {
    width: '90%',
  },
  SectionStyleAmt: {
    width: '100%',
  },
  nameInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  countInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingTop: 0,
    paddingBottom: 5,
    textAlign: 'left',
  },
  createButton: {
    backgroundColor: '#0D59A9',
    width: '50%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  createSectionStyle: {
    width: '100%',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  pickerSelectView: {
    width: '90%',
    borderRadius: 5,
    borderWidth: 1,
    height: 45,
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
    color: 'gray',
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
  containerStyle: {
    borderWidth: 0.5,
    borderColor: 'black',
    borderRadius: 5,
    width: 250,
  },
  styleText: {fontSize: 15},
  inputSearchStyle: {
    height: 45,
    fontSize: 14,
    backgroundColor: '#fff',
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
  txtLabel: {
    width: '100%',
    fontWeight: '500',
    fontSize: 15,
    paddingBottom: 5,
    color: '#0D59A9',
  },
  inputStyleDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    backgroundColor: '#dddddd',
    color: 'black',
  },
  modView: {
    width: '100%',
    height: 40,
    marginTop: 20,
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modBtn1: {
    width: 100,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    borderRadius: 5,
    marginRight: 10,
  },
  modBtn2: {
    width: 100,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0D59A9',
    borderRadius: 5,
  },
  modTxt: {
    color: '#fff',
    fontWeight: 'bold',
  },
  panSectionStyle: {
    width: '100%',
    paddingBottom: 10,
  },
  dateInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
});
