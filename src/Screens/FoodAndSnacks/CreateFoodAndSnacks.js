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
  const [isFood, setIsFood] = useState();

  const staticData = [{categoryName: 'Create New Category'}];

  const concatData = staticData.concat(categoryNameData);

  const foodCategoryData = concatData
    .filter(item => item.isFood === true)
    .map(item => ({
      label: item?.categoryName,
      value: item?.categoryName,
      item: item,
    }));

  const snacksCategoryData = concatData
    .filter(item => item.isFood === false)
    .map(item => ({
      label: item?.categoryName,
      value: item?.categoryName,
      item: item,
    }));

  foodCategoryData.unshift({
    label: 'Create New Category',
    value: 'Create New Category',
    item: null,
    bold: true,
  });

  snacksCategoryData.unshift({
    label: 'Create New Category',
    value: 'Create New Category',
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
  });
  const foodValidate = yup.object().shape({
    foodName: yup.string().required('Required'),
    foodCount: yup.string().required('Required'),
    foodAmount: yup.string().required('Required'),
  });

  const snacksFormikRef = useRef(null);
  const foodFormikRef = useRef(null);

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
      name: values.foodName,
      count: values.foodCount,
      amountPerProduct: values.foodAmount,
      userId: userId,
      month: month,
      year: yearString,
      isFood: true,
    }).then(res => {
      setIsLoading(false);
      if (res?.status === 201) {
        alert('Food Created');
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
      isFood: false,
    }).then(res => {
      setIsLoading(false);
      if (res?.status === 201) {
        alert('Snacks Created');
        resetForm({values: ''});
        Keyboard.dismiss();
      }
    });
  };

  const isFocused = useIsFocused();

  const submitFoodAndSnacksCategory = () => {
    Api.post('/api/v1/foodandsnacks/category/name', {
      categoryName: categoryName,
      isFood: isFood,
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
    if (isFocused) {
      getFoodAndSnacksCategoryName();
    }
    return () => {
      if (userRole === 'super_admin' || dataAccess[0]?.foodAndSnacksCreate) {
        snacksFormikRef.current.resetForm();
        foodFormikRef.current.resetForm();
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
              <View style={{flex: 1, marginBottom: 50}}>
                <Formik
                  validateOnBlur={false}
                  innerRef={foodFormikRef}
                  initialValues={{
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
                          <View
                            style={{
                              flexDirection: 'row',
                              width: '100%',
                            }}>
                            <View style={{width: '50%'}}>
                              <Text style={styles.label}>Food Name</Text>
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
                                    if (e.value === 'Create New Category') {
                                      setOpenModel(true);
                                      setIsFood(true);
                                    } else {
                                      setFieldValue('foodName', e.label);
                                      setIsFood(true);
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

                            <View style={{width: '25%'}}>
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

                            <View style={{width: '25%'}}>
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
                                  placeholder="Amt"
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
                          <View
                            style={{
                              flexDirection: 'row',
                              width: '100%',
                            }}>
                            <View style={{width: '50%'}}>
                              <Text style={styles.label}>Snacks Name</Text>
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
                                    if (e.value === 'Create New Category') {
                                      setOpenModel(true);
                                      setIsFood(false);
                                    } else {
                                      setFieldValue('snacksName', e.label);
                                      setIsFood(false);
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

                            <View style={{width: '25%'}}>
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

                            <View style={{width: '25%'}}>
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
                                  placeholder="Amt"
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
    paddingTop: 10,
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
});
