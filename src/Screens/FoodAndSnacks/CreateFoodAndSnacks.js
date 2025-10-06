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
  Keyboard,
  Modal,
} from 'react-native';
import * as yup from 'yup';
import Api from '../../Api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Dropdown} from 'react-native-element-dropdown';

function CreateFoodAndSnacks() {
  const [isLoading, setIsLoading] = useState(false);
  const [dataAccess, setDataAccess] = useState('');
  const [userRole, setUserRole] = useState('');
  const [openModel, setOpenModel] = useState(false);
  const [categoryName, setCategoryName] = useState('');
  const [categoryNameData, setCategoryNameData] = useState([]);
  const [isTitle, setIsTitle] = useState();
  const [isDealer, setIsDealer] = useState();

  const isFocused = useIsFocused();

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

  const snacksValidate = yup.object().shape({
    snacksName: yup.string().required('Required'),
    snacksCount: yup.string().required('Required'),
    snacksAmount: yup.string().required('Required'),
    dealerName: yup.string().required('Required'),
  });
  const foodValidate = yup.object().shape({
    foodName: yup.string().required('Required'),
    foodCount: yup.string().required('Required'),
    foodAmount: yup.string().required('Required'),
    dealerName: yup.string().required('Required'),
  });

  const teaValidate = yup.object().shape({
    teaName: yup.string().required('Required'),
    teaCount: yup.string().required('Required'),
    teaAmount: yup.string().required('Required'),
    dealerName: yup.string().required('Required'),
  });

  const snacksFormikRef = useRef(null);
  const foodFormikRef = useRef(null);
  const teaFormikRef = useRef(null);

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

  const submitFood = async (values, {resetForm}) => {
    setIsLoading(true);
    const userId = await AsyncStorage.getItem('userId');
    Api.post('/api/v1/foodandsnacks/create', {
      isDealer: values.dealerName,
      name: values.foodName,
      count: values.foodCount,
      amountPerProduct: values.foodAmount,
      userId: userId,
      month: month,
      year: yearString,
      isTitle: isTitle,
      isDealer: values.dealerName,
    }).then(res => {
      setIsLoading(false);
      if (res?.status === 201) {
        alert('Food Created');
        setIsTitle();
        setIsDealer();
        resetForm({values: ''});
        Keyboard.dismiss();
      }
    });
  };

  const submitSnacks = async (values, {resetForm}) => {
    setIsLoading(true);
    const userId = await AsyncStorage.getItem('userId');
    Api.post('/api/v1/foodandsnacks/create', {
      name: values.snacksName,
      count: values.snacksCount,
      amountPerProduct: values.snacksAmount,
      userId: userId,
      month: month,
      year: yearString,
      isTitle: isTitle,
      isDealer: values.dealerName,
    }).then(res => {
      setIsLoading(false);
      if (res?.status === 201) {
        setIsTitle();
        setIsDealer();
        alert('Snacks Created');
        resetForm({values: ''});
        Keyboard.dismiss();
      }
    });
  };

  const submitTea = async (values, {resetForm}) => {
    setIsLoading(true);
    const userId = await AsyncStorage.getItem('userId');
    Api.post('/api/v1/foodandsnacks/create', {
      name: values.teaName,
      count: values.teaCount,
      amountPerProduct: values.teaAmount,
      userId: userId,
      month: month,
      year: yearString,
      isTitle: isTitle,
      isDealer: values.dealerName,
    }).then(res => {
      setIsLoading(false);
      if (res?.status === 201) {
        setIsTitle();
        setIsDealer();
        alert('Tea Created');
        resetForm({values: ''});
        Keyboard.dismiss();
      }
    });
  };

  const submitFoodAndSnacksCategory = () => {
    Api.post('/api/v1/foodandsnacks/category/name', {
      categoryName: categoryName,
      isTitle: isTitle,
      isDealer: isDealer,
    }).then(res => {
      setIsTitle();
      setIsDealer();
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
    if (isFocused) {
      getFoodAndSnacksCategoryName();
    }
    return () => {
      if (userRole === 'super_admin' || dataAccess[0]?.foodAndSnacksCreate) {
        snacksFormikRef.current.resetForm();
        foodFormikRef.current.resetForm();
        teaFormikRef.current.resetForm();
      }
    };
  }, [isFocused]);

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
  }, []);

  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={styles.secView}>
          {userRole === 'super_admin' || dataAccess[0]?.foodAndSnacksCreate ? (
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}>
              <View style={{flex: 1, paddingBottom: 20}}>
                <Formik
                  validateOnBlur={false}
                  innerRef={foodFormikRef}
                  initialValues={{
                    dealerName: '',
                    foodName: '',
                    foodCount: '',
                    foodAmount: '',
                  }}
                  onSubmit={(values, {resetForm}) =>
                    submitFood(values, {resetForm})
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
                            <Text style={styles.headText}>Food</Text>
                          </View>
                          <View>
                            <View
                              style={{
                                flexDirection: 'row',
                              }}>
                              <View style={{width: '50%'}}>
                                <Text style={[styles.label, {paddingTop: 10}]}>
                                  Dealer
                                </Text>
                                <View style={styles.pickerSelectView}>
                                  <Dropdown
                                    style={styles.button1}
                                    dropdownPosition="vertical"
                                    placeholderStyle={styles.placeholderStyle1}
                                    selectedTextStyle={
                                      styles.selectedTextStyle1
                                    }
                                    itemTextStyle={styles.styleText}
                                    inputSearchStyle={styles.inputSearchStyle}
                                    containerStyle={styles.containerStyle}
                                    iconStyle={styles.iconStyle1}
                                    data={
                                      foodDealerCategoryData
                                        ? foodDealerCategoryData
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
                                      if (e.value === 'Create New Dealer') {
                                        setOpenModel(true);
                                        setIsDealer('foodDealer');
                                      } else {
                                        setFieldValue('dealerName', e.label);
                                        setIsDealer('foodDealer');
                                      }
                                    }}
                                  />
                                </View>
                                <Text
                                  type="error"
                                  visible={errors.dealerName}
                                  style={styles.errorText}>
                                  {touched.dealerName && errors.dealerName}
                                </Text>
                              </View>

                              <View style={{width: '50%'}}>
                                <Text style={[styles.label, {paddingTop: 10}]}>
                                  Food Name
                                </Text>
                                <View style={styles.pickerSelectView}>
                                  <Dropdown
                                    style={styles.button1}
                                    dropdownPosition="vertical"
                                    placeholderStyle={styles.placeholderStyle1}
                                    selectedTextStyle={
                                      styles.selectedTextStyle1
                                    }
                                    itemTextStyle={styles.styleText}
                                    inputSearchStyle={styles.inputSearchStyle}
                                    containerStyle={styles.containerStyle}
                                    iconStyle={styles.iconStyle1}
                                    data={
                                      foodCategoryData ? foodCategoryData : null
                                    }
                                    search
                                    maxHeight={500}
                                    labelField="label"
                                    valueField="value"
                                    placeholder="Select Food"
                                    searchPlaceholder="Search..."
                                    value={values.foodName}
                                    renderItem={renderDropdownItem}
                                    onChange={e => {
                                      setIsDealer();
                                      if (e.value === 'Create New Food Name') {
                                        setOpenModel(true);
                                        setIsTitle('food');
                                      } else {
                                        setFieldValue('foodName', e.label);
                                        setIsTitle('food');
                                      }
                                    }}
                                  />
                                </View>
                                <Text
                                  type="error"
                                  visible={errors.foodName}
                                  style={styles.errorText}>
                                  {touched.foodName && errors.foodName}
                                </Text>
                              </View>
                            </View>

                            <View
                              style={{
                                flexDirection: 'row',
                                width: '100%',
                              }}>
                              <View style={{width: '50%'}}>
                                <Text style={styles.label}>Count</Text>
                                <View style={styles.SectionStyleCount}>
                                  <TextInput
                                    name="foodCount"
                                    onChangeText={handleChange('foodCount')}
                                    onBlur={handleBlur('foodCount')}
                                    value={values.foodCount}
                                    style={styles.countInputStyle}
                                    placeholder="Count"
                                    keyboardType="numeric"
                                  />
                                </View>
                                <Text
                                  type="error"
                                  visible={errors.foodCount}
                                  style={styles.errorText}>
                                  {touched.foodCount && errors.foodCount}
                                </Text>
                              </View>

                              <View style={{width: '50%'}}>
                                <Text style={styles.label}>Amount</Text>
                                <View style={styles.SectionStyleAmt}>
                                  <TextInput
                                    name="foodAmount"
                                    onChangeText={text => {
                                      // Remove commas and dots from the input
                                      const cleanedText = text.replace(
                                        /[,\.]/g,
                                        '',
                                      );
                                      handleChange('foodAmount')(cleanedText);
                                    }}
                                    onBlur={handleBlur('foodAmount')}
                                    value={values.foodAmount}
                                    style={styles.countInputStyle}
                                    placeholder="Amount"
                                    keyboardType="numeric"
                                  />
                                </View>
                                <Text
                                  type="error"
                                  visible={errors.foodAmount}
                                  style={styles.errorText}>
                                  {touched.foodAmount && errors.foodAmount}
                                </Text>
                              </View>
                            </View>
                          </View>
                          <View style={styles.createSectionStyle}>
                            <TouchableOpacity
                              style={styles.createButton}
                              onPress={handleSubmit}>
                              <Text style={styles.createButtonText}>
                                Save Food
                              </Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      </KeyboardAvoidingView>
                    </View>
                  )}
                </Formik>
              </View>

              <View style={{flex: 1}}>
                <Formik
                  validateOnBlur={false}
                  innerRef={snacksFormikRef}
                  initialValues={{
                    snacksName: '',
                    snacksCount: '',
                    snacksAmount: '',
                    dealerName: '',
                  }}
                  onSubmit={(values, {resetForm}) =>
                    submitSnacks(values, {resetForm})
                  }
                  validationSchema={snacksValidate}>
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
                            <Text style={styles.headText}>Snacks</Text>
                          </View>
                          <View>
                            <View
                              style={{
                                flexDirection: 'row',
                              }}>
                              <View style={{width: '50%'}}>
                                <Text style={[styles.label, {paddingTop: 10}]}>
                                  Dealer
                                </Text>
                                <View style={styles.pickerSelectView}>
                                  <Dropdown
                                    style={styles.button1}
                                    dropdownPosition="vertical"
                                    placeholderStyle={styles.placeholderStyle1}
                                    selectedTextStyle={
                                      styles.selectedTextStyle1
                                    }
                                    itemTextStyle={styles.styleText}
                                    inputSearchStyle={styles.inputSearchStyle}
                                    containerStyle={styles.containerStyle}
                                    iconStyle={styles.iconStyle1}
                                    data={
                                      snacksDealerCategoryData
                                        ? snacksDealerCategoryData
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
                                      if (e.value === 'Create New Dealer') {
                                        setOpenModel(true);
                                        setIsDealer('snacksDealer');
                                      } else {
                                        setFieldValue('dealerName', e.label);
                                        setIsDealer('snacksDealer');
                                      }
                                    }}
                                  />
                                </View>
                                <Text
                                  type="error"
                                  visible={errors.dealerName}
                                  style={styles.errorText}>
                                  {touched.dealerName && errors.dealerName}
                                </Text>
                              </View>

                              <View style={{width: '50%'}}>
                                <Text style={[styles.label, {paddingTop: 10}]}>
                                  Snacks Name
                                </Text>
                                <View style={styles.pickerSelectView}>
                                  <Dropdown
                                    style={styles.button1}
                                    dropdownPosition="vertical"
                                    placeholderStyle={styles.placeholderStyle1}
                                    selectedTextStyle={
                                      styles.selectedTextStyle1
                                    }
                                    itemTextStyle={styles.styleText}
                                    inputSearchStyle={styles.inputSearchStyle}
                                    containerStyle={styles.containerStyle}
                                    iconStyle={styles.iconStyle1}
                                    data={
                                      snacksCategoryData
                                        ? snacksCategoryData
                                        : null
                                    }
                                    search
                                    maxHeight={500}
                                    labelField="label"
                                    valueField="value"
                                    placeholder="Select Snacks"
                                    searchPlaceholder="Search..."
                                    value={values.snacksName}
                                    renderItem={renderDropdownItem}
                                    onChange={e => {
                                      setIsDealer();
                                      if (
                                        e.value === 'Create New Snacks Name'
                                      ) {
                                        setOpenModel(true);
                                        setIsTitle('snacks');
                                      } else {
                                        setFieldValue('snacksName', e.label);
                                        setIsTitle('snacks');
                                      }
                                    }}
                                  />
                                </View>
                                <Text
                                  type="error"
                                  visible={errors.snacksName}
                                  style={styles.errorText}>
                                  {touched.snacksName && errors.snacksName}
                                </Text>
                              </View>
                            </View>

                            <View
                              style={{
                                flexDirection: 'row',
                                width: '100%',
                              }}>
                              <View style={{width: '50%'}}>
                                <Text style={styles.label}>Count</Text>
                                <View style={styles.SectionStyleCount}>
                                  <TextInput
                                    name="snacksCount"
                                    onChangeText={handleChange('snacksCount')}
                                    onBlur={handleBlur('snacksCount')}
                                    value={values.snacksCount}
                                    style={styles.countInputStyle}
                                    placeholder="Count"
                                    keyboardType="numeric"
                                  />
                                </View>
                                <Text
                                  type="error"
                                  visible={errors.snacksCount}
                                  style={styles.errorText}>
                                  {touched.snacksCount && errors.snacksCount}
                                </Text>
                              </View>

                              <View style={{width: '50%'}}>
                                <Text style={styles.label}>Amount</Text>
                                <View style={styles.SectionStyleAmt}>
                                  <TextInput
                                    name="snacksAmount"
                                    onChangeText={text => {
                                      // Remove commas and dots from the input
                                      const cleanedText = text.replace(
                                        /[,\.]/g,
                                        '',
                                      );
                                      handleChange('snacksAmount')(cleanedText);
                                    }}
                                    onBlur={handleBlur('snacksAmount')}
                                    value={values.snacksAmount}
                                    style={styles.countInputStyle}
                                    placeholder="Amount"
                                    keyboardType="numeric"
                                  />
                                </View>
                                <Text
                                  type="error"
                                  visible={errors.snacksAmount}
                                  style={styles.errorText}>
                                  {touched.snacksAmount && errors.snacksAmount}
                                </Text>
                              </View>
                            </View>
                          </View>
                          <View style={styles.createSectionStyle}>
                            <TouchableOpacity
                              style={styles.createButton}
                              onPress={handleSubmit}>
                              <Text style={styles.createButtonText}>
                                Save Snacks
                              </Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      </KeyboardAvoidingView>
                    </View>
                  )}
                </Formik>
              </View>

              <View style={{flex: 1, paddingTop: 20}}>
                <Formik
                  validateOnBlur={false}
                  innerRef={teaFormikRef}
                  initialValues={{
                    dealerName: '',
                    teaName: '',
                    teaCount: '',
                    teaAmount: '',
                  }}
                  onSubmit={(values, {resetForm}) =>
                    submitTea(values, {resetForm})
                  }
                  validationSchema={teaValidate}>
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
                            <Text style={styles.headText}>Tea</Text>
                          </View>
                          <View>
                            <View
                              style={{
                                flexDirection: 'row',
                              }}>
                              <View style={{width: '50%'}}>
                                <Text style={[styles.label, {paddingTop: 10}]}>
                                  Dealer
                                </Text>
                                <View style={styles.pickerSelectView}>
                                  <Dropdown
                                    style={styles.button1}
                                    dropdownPosition="vertical"
                                    placeholderStyle={styles.placeholderStyle1}
                                    selectedTextStyle={
                                      styles.selectedTextStyle1
                                    }
                                    itemTextStyle={styles.styleText}
                                    inputSearchStyle={styles.inputSearchStyle}
                                    containerStyle={styles.containerStyle1}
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
                                <Text
                                  type="error"
                                  visible={errors.dealerName}
                                  style={styles.errorText}>
                                  {touched.dealerName && errors.dealerName}
                                </Text>
                              </View>

                              <View style={{width: '50%'}}>
                                <Text style={[styles.label, {paddingTop: 10}]}>
                                  Tea Name
                                </Text>
                                <View style={styles.pickerSelectView}>
                                  <Dropdown
                                    style={styles.button1}
                                    dropdownPosition="vertical"
                                    placeholderStyle={styles.placeholderStyle1}
                                    selectedTextStyle={
                                      styles.selectedTextStyle1
                                    }
                                    itemTextStyle={styles.styleText}
                                    inputSearchStyle={styles.inputSearchStyle}
                                    containerStyle={styles.containerStyle1}
                                    iconStyle={styles.iconStyle1}
                                    data={
                                      teaCategoryData ? teaCategoryData : null
                                    }
                                    search
                                    maxHeight={500}
                                    labelField="label"
                                    valueField="value"
                                    placeholder="Select Tea"
                                    searchPlaceholder="Search..."
                                    value={values.teaName}
                                    renderItem={renderDropdownItem}
                                    onChange={e => {
                                      setIsDealer();
                                      if (e.value === 'Create New Name') {
                                        setOpenModel(true);
                                        setIsTitle('tea');
                                      } else {
                                        setFieldValue('teaName', e.label);
                                        setIsTitle('tea');
                                      }
                                    }}
                                  />
                                </View>
                                <Text
                                  type="error"
                                  visible={errors.teaName}
                                  style={styles.errorText}>
                                  {touched.teaName && errors.teaName}
                                </Text>
                              </View>
                            </View>

                            <View
                              style={{
                                flexDirection: 'row',
                                width: '100%',
                              }}>
                              <View style={{width: '50%'}}>
                                <Text style={styles.label}>Count</Text>
                                <View style={styles.SectionStyleCount}>
                                  <TextInput
                                    name="teaCount"
                                    onChangeText={handleChange('teaCount')}
                                    onBlur={handleBlur('teaCount')}
                                    value={values.teaCount}
                                    style={styles.countInputStyle}
                                    placeholder="Count"
                                    keyboardType="numeric"
                                  />
                                </View>
                                <Text
                                  type="error"
                                  visible={errors.teaCount}
                                  style={styles.errorText}>
                                  {touched.teaCount && errors.teaCount}
                                </Text>
                              </View>

                              <View style={{width: '50%'}}>
                                <Text style={styles.label}>Amount</Text>
                                <View style={styles.SectionStyleAmt}>
                                  <TextInput
                                    name="teaAmount"
                                    onChangeText={text => {
                                      // Remove commas and dots from the input
                                      const cleanedText = text.replace(
                                        /[,\.]/g,
                                        '',
                                      );
                                      handleChange('teaAmount')(cleanedText);
                                    }}
                                    onBlur={handleBlur('teaAmount')}
                                    value={values.teaAmount}
                                    style={styles.countInputStyle}
                                    placeholder="Amount"
                                    keyboardType="numeric"
                                  />
                                </View>
                                <Text
                                  type="error"
                                  visible={errors.teaAmount}
                                  style={styles.errorText}>
                                  {touched.teaAmount && errors.teaAmount}
                                </Text>
                              </View>
                            </View>
                          </View>
                          <View style={styles.createSectionStyle}>
                            <TouchableOpacity
                              style={styles.createButton}
                              onPress={handleSubmit}>
                              <Text style={styles.createButtonText}>
                                Save Tea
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

export default CreateFoodAndSnacks;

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
  },
  headLabel: {
    backgroundColor: '#0D59A9',
    height: 30,
    width: '100%',
    justifyContent: 'center',
    paddingLeft: 10,
  },
  headText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  SectionStyle: {
    width: '90%',
  },
  SectionStyleCount: {
    width: '90%',
  },
  SectionStyleAmt: {
    width: '90%',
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
    height: 35,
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
    height: 35,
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
    height: 35,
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
    fontSize: 12,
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
  containerStyle1: {
    borderWidth: 0.5,
    borderColor: 'black',
    borderRadius: 5,
    width: 250,
    top: -200,
    height: 800,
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
});
