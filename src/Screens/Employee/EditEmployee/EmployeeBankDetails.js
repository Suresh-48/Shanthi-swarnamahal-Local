import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  KeyboardAvoidingView,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import {TextInput as Input, HelperText} from 'react-native-paper';
import {Formik} from 'formik';
import * as yup from 'yup';
import Api from '../../../Api';
import RNPickerSelect from 'react-native-picker-select';

export default function EmployeeBankDetails(props) {
  const [employeeId, setEmployeeId] = useState(
    props?.route?.params?.employeeDetails?.id,
  );
  const [userBankDetails, setUserBankDetails] = useState();
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userRole, setUserRole] = useState(props?.route?.params?.userRole);
  const [dataAccess, setDataAccess] = useState(
    props?.route?.params?.dataAccess,
  );

  const isPermission =
    userRole === 'super_admin' ||
    dataAccess[0]?.empBankDetailsCreate ||
    dataAccess[0].empBankDetailsEdit
      ? true
      : false;

  const reg = /[A-Z|a-z]{4}[0][a-zA-Z0-9]{6}$/;

  const errorHandlingSchema = yup.object().shape({
    bankName: yup.string().required('Bank Name is required'),
    accountName: yup.string().required('Account Holder Name is required'),
    accountNumber: yup
      .string()
      .min(10, 'Enter Valid Account Number')
      .required('Account Number is required'),
    accountType: yup
      .string()
      .typeError('Account Type is required')
      .required('Account Type is required'),
    ifsc: yup
      .string()
      .matches(reg, 'Enter Valid IFSC Code')
      .required('IFSC is required'),
    branchName: yup.string().required('Branch Name is required'),
  });

  const getUserBankDetails = () => {
    Api.get(`api/v1/user/${employeeId}`).then(res => {
      const userBankDetails = res?.data?.userData?.bankId;
      setUserBankDetails(userBankDetails);
      setRefreshing(false);
    });
  };

  const submitUserBankDetails = values => {
    setIsLoading(true);
    Api.post('api/v1/employee/bank/create', {
      bankName: values.bankName,
      accountName: values.accountName,
      accountNumber: values.accountNumber,
      accountType: values.accountType,
      ifscCode: values.ifsc,
      branchName: values.branchName,
      userId: employeeId,
    }).then(res => {
      getUserBankDetails();
      setIsLoading(false);
      alert(res?.data?.message);
    });
  };

  const updateUserBankDetails = values => {
    const userBankDetailId = userBankDetails._id;
    setIsLoading(true);

    Api.put(`api/v1/employee/bank/${userBankDetailId}`, {
      bankName: values.bankName,
      accountName: values.accountName,
      accountNumber: values.accountNumber,
      accountType: values.accountType,
      ifscCode: values.ifsc,
      branchName: values.branchName,
    }).then(res => {
      getUserBankDetails();
      setIsLoading(false);
      alert(res?.data?.message);
    });
  };

  useEffect(() => {
    getUserBankDetails();
  }, []);

  return (
    <View style={styles.mainView}>
      {userRole === 'super_admin' ||
      dataAccess[0]?.empBankDetailsView ||
      dataAccess[0]?.empBankDetailsCreate ||
      dataAccess[0].empBankDetailsEdit ? (
        isLoading ? (
          <ActivityIndicator size={38} color={'#0D59A9'} />
        ) : (
          <View style={{flex: 1}}>
            <Formik
              enableReinitialize={true}
              initialValues={{
                bankName: userBankDetails?.bankName
                  ? userBankDetails?.bankName
                  : '',
                accountName: userBankDetails?.accountName
                  ? userBankDetails?.accountName
                  : '',
                accountNumber: userBankDetails?.accountNumber
                  ? userBankDetails?.accountNumber
                  : '',
                accountType: userBankDetails?.accountType
                  ? userBankDetails?.accountType
                  : '',
                ifsc: userBankDetails?.ifscCode
                  ? userBankDetails?.ifscCode
                  : '',
                branchName: userBankDetails?.branchName
                  ? userBankDetails?.branchName
                  : '',
              }}
              validationSchema={errorHandlingSchema}
              onSubmit={values => {
                userBankDetails?._id === undefined || null
                  ? submitUserBankDetails(values)
                  : updateUserBankDetails(values);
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
                <ScrollView
                  keyboardShouldPersistTaps="handled"
                  showsVerticalScrollIndicator={false}
                  refreshControl={
                    <RefreshControl
                      refreshing={refreshing}
                      onRefresh={() => {
                        setRefreshing(true);
                        getUserBankDetails();
                      }}
                    />
                  }>
                  <View style={styles.topView}>
                    <KeyboardAvoidingView enabled>
                      <Text style={styles.label}>Bank Name</Text>
                      <View style={styles.sectionStyle}>
                        <TextInput
                          editable={isPermission}
                          style={[
                            styles.inputStyle,
                            {backgroundColor: isPermission ? '' : '#dddddd'},
                          ]}
                          placeholder="Bank Name"
                          name="bankName"
                          onChangeText={handleChange('bankName')}
                          onBlur={handleBlur('bankName')}
                          value={values.bankName}
                          autoCapitalize={'characters'}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.bankName}
                        style={styles.errorText}>
                        {touched.bankName && errors.bankName}
                      </HelperText>

                      <Text style={styles.label}>Account Holder Name</Text>
                      <View style={styles.sectionStyle}>
                        <TextInput
                          editable={isPermission}
                          style={[
                            styles.inputStyle,
                            {backgroundColor: isPermission ? '' : '#dddddd'},
                          ]}
                          placeholder="Account Holder Name"
                          name="accountName"
                          onChangeText={handleChange('accountName')}
                          onBlur={handleBlur('accountName')}
                          value={values.accountName}
                          autoCapitalize={'characters'}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.accountName}
                        style={styles.errorText}>
                        {touched.accountName && errors.accountName}
                      </HelperText>

                      <Text style={styles.label}>Account Number</Text>
                      <View style={styles.sectionStyle}>
                        <TextInput
                          editable={isPermission}
                          style={[
                            styles.inputStyle,
                            {backgroundColor: isPermission ? '' : '#dddddd'},
                          ]}
                          placeholder="Account Number"
                          name="accountNumber"
                          onChangeText={text => {
                            // Remove commas and dots from the input
                            const cleanedText = text.replace(/[,\.]/g, '');
                            handleChange('accountNumber')(cleanedText);
                          }}
                          onBlur={handleBlur('accountNumber')}
                          value={values.accountNumber}
                          keyboardType="numeric"
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.accountNumber}
                        style={styles.errorText}>
                        {touched.accountNumber && errors.accountNumber}
                      </HelperText>

                      <Text style={styles.label}>Account Type</Text>
                      <View
                        style={[
                          styles.pickerSelectView,
                          {backgroundColor: isPermission ? '' : '#dddddd'},
                        ]}>
                        <RNPickerSelect
                          disabled={!isPermission}
                          placeholder={{
                            label: 'Select Account Type...',
                            value: null,
                          }}
                          style={{placeholder: {color: 'gray'}}}
                          items={[
                            {label: 'SAVINGS', value: 'SAVINGS'},
                            {label: 'CURRENT', value: 'CURRENT'},
                          ]}
                          onValueChange={(itemValue, itemIndex) => {
                            setFieldValue('accountType', itemValue);
                          }}
                          name="accountType"
                          value={values.accountType}
                          useNativeAndroidPickerStyle={true}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.accountType}
                        style={styles.errorText}>
                        {touched.accountType && errors.accountType}
                      </HelperText>

                      <Text style={styles.label}>IFSC</Text>
                      <View style={styles.sectionStyle}>
                        <TextInput
                          editable={isPermission}
                          style={[
                            styles.inputStyle,
                            {backgroundColor: isPermission ? '' : '#dddddd'},
                          ]}
                          placeholder="IFSC"
                          name="ifsc"
                          onChangeText={handleChange('ifsc')}
                          onBlur={handleBlur('ifsc')}
                          value={values.ifsc}
                          autoCapitalize={'characters'}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.ifsc}
                        style={styles.errorText}>
                        {touched.ifsc && errors.ifsc}
                      </HelperText>

                      <Text style={styles.label}>Branch Name</Text>
                      <View style={styles.sectionStyle}>
                        <TextInput
                          editable={isPermission}
                          style={[
                            styles.inputStyle,
                            {backgroundColor: isPermission ? '' : '#dddddd'},
                          ]}
                          placeholder="Branch Name"
                          name="branchName"
                          onChangeText={handleChange('branchName')}
                          onBlur={handleBlur('branchName')}
                          value={values.branchName}
                          autoCapitalize={'characters'}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.branchName}
                        style={styles.errorText}>
                        {touched.branchName && errors.branchName}
                      </HelperText>

                      <View style={styles.createSectionStyle}>
                        <TouchableOpacity
                          disabled={!isPermission}
                          style={[
                            styles.createButton,
                            {
                              backgroundColor: isPermission
                                ? '#0D59A9'
                                : 'gray',
                            },
                          ]}
                          onPress={handleSubmit}>
                          <Text style={styles.createButtonText}>
                            {userBankDetails?._id === undefined || null
                              ? 'Create'
                              : 'Save Changes'}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </KeyboardAvoidingView>
                  </View>
                </ScrollView>
              )}
            </Formik>
          </View>
        )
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

const styles = StyleSheet.create({
  mainView: {flex: 1, backgroundColor: '#fff', justifyContent: 'center'},
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  topView: {paddingTop: 10},
  sectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    color: 'black',
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
  createSectionStyle: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingTop: 0,
    paddingBottom: 10,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  createButton: {
    backgroundColor: '#0D59A9',
    width: '100%',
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
  pickerSelectView: {
    width: '90%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 45,
    marginTop: 2,
  },
});
