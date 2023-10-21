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
} from 'react-native';
import * as yup from 'yup';
import Api from '../../Api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function FoodAndSnacksEdit(props) {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState(props?.route?.params?.data);
  const [isType, setIsType] = useState(props?.route?.params?.type);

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

  const foodFormikRef = useRef(null);

  const isFocused = useIsFocused();

  const foodValidate = yup.object().shape({
    name: yup.string().required('Required'),
    count: yup.string().required('Required'),
    amount: yup.string().required('Required'),
  });

  const foodAndSnacksUpdate = async values => {
    setIsLoading(true);
    const userId = await AsyncStorage.getItem('userId');
    Api.put(`/api/v1/foodandsnacks/${data?.id}`, {
      month: month,
      userId: userId,
      name: values?.name,
      count: values?.count,
      amount: values?.amount,
    }).then(res => {
      setIsLoading(false);
      alert('Updated Successfully!!');
      props.navigation.goBack();
    });
  };

  useEffect(() => {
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
                  name: data?.name,
                  count: data?.count,
                  amount: data?.amount,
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
                            {isType === 'food' ? 'Food' : 'Snacks'}
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            width: '100%',
                          }}>
                          <View style={{width: '50%'}}>
                            <Text style={styles.label}>
                              {isType === 'food' ? 'Food Name' : 'Snacks Name'}
                            </Text>
                            <View style={styles.SectionStyle}>
                              <TextInput
                                name="name"
                                onChangeText={handleChange('name')}
                                onBlur={handleBlur('name')}
                                value={values.name}
                                style={styles.nameInputStyle}
                                placeholder="Name"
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
});
