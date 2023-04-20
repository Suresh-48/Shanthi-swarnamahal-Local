import React, {useState, createRef, useRef} from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Image,
  ActivityIndicator,
  Modal,
} from 'react-native';
import {Formik} from 'formik';
import * as yup from 'yup';
import {TextInput as Input, HelperText} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from '../../Api.js';
import EyeIcon from 'react-native-vector-icons/FontAwesome5';
import messaging from '@react-native-firebase/messaging';
import AudioRecorderPlayer, {
  AVEncoderAudioQualityIOSType,
  AVEncodingOption,
  AudioEncoderAndroidType,
  AudioSet,
  AudioSourceAndroidType,
} from 'react-native-audio-recorder-player';

export default function Login({navigation}) {
  const [passwordShown, setPasswordShown] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const phoneRegExp =
    /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

  const loginSchema = yup.object().shape({
    phone: yup
      .string()
      .required('Phone Number is required')
      .matches(phoneRegExp, 'Phone number is not valid')
      .min(10, 'Enter Valid Phone Number')
      .max(10, 'Enter Valid Phone Number'),
    password: yup
      .string()
      .matches(
        '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])',
        'Password Should Contain Uppercase, Lowercase, Numbers and Special Characters',
      )
      .min(8, 'Password Required Minimum 8 Characters')
      .required('Password is required'),
  });

  const passwordVisibility = () => {
    setPasswordShown(!passwordShown);
  };

  const audioRecorderPlayer = useRef(new AudioRecorderPlayer()).current;

  const getStoragePermission = async () => {
    await audioRecorderPlayer.startRecorder();
    await audioRecorderPlayer.stopRecorder();
    audioRecorderPlayer.removeRecordBackListener();
  };

  const loginSubmit = async (values, {resetForm}) => {
    setOpenModal(true);
    await messaging().getToken();
    await messaging().deleteToken();
    const fcmToken = await messaging().getToken();
    Api.post('api/v1/user/login', {
      phone: values.phone,
      password: values.password,
      fcmToken: fcmToken,
    })
      .then(async response => {
        setOpenModal(false);
        const userData = response?.data;

        if (userData.status == 'Created') {
          const userId = ['userId', userData?.user?.id];
          const name = ['name', userData?.user?.name];
          const email = ['email', userData?.user?.email];
          const phone = ['phone', userData?.user?.phone];
          const role = ['role', userData?.user?.role];
          const password = ['password', userData?.user?.password];

          await AsyncStorage.multiSet([
            userId,
            name,
            email,
            phone,
            role,
            password,
          ]);

          getStoragePermission(); //Get Permission For Internal and External Storage
          if (userData?.user?.role === 'super_admin') {
            resetForm({values: ''});
            navigation.navigate('drawer_root', {
              role: userData?.user?.role,
              id: userData?.user?.id,
            });
          }

          if (userData?.user?.role != 'super_admin') {
            Api.get(
              `api/v1/specialUser/permission/get/access/${userData?.user?.id}`,
            ).then(async res => {
              const data =
                res?.data?.getPermissionDetails?.userSpecialPermission[0];
              const empView = ['empView', JSON.stringify(data?.empView)];
              const empCreate = ['empCreate', JSON.stringify(data?.empCreate)];
              const empEdit = ['empEdit', JSON.stringify(data?.empEdit)];
              const empDelete = ['empDelete', JSON.stringify(data?.empDelete)];
              const empReportView = [
                'empReportView',
                JSON.stringify(data?.empReportView), 
              ];
              const empReportCreate = [
                'empReportCreate',
                JSON.stringify(data?.empReportCreate),
              ];
              const empReportEdit = [
                'empReportEdit',
                JSON.stringify(data?.empReportEdit),
              ];
              const empReportDelete = [
                'empReportDelete',
                JSON.stringify(data?.empReportDelete),
              ];
              const usersView = ['usersView', JSON.stringify(data?.usersView)];
              const usersCreate = [
                'usersCreate',
                JSON.stringify(data?.usersCreate),
              ];
              const usersEdit = ['usersEdit', JSON.stringify(data?.usersEdit)];
              const usersDelete = [
                'usersDelete',
                JSON.stringify(data?.usersDelete),
              ];
              const masterView = [
                'masterView',
                JSON.stringify(data?.masterView),
              ];
              const masterCreate = [
                'masterCreate',
                JSON.stringify(data?.masterCreate),
              ];
              const masterEdit = [
                'masterEdit',
                JSON.stringify(data?.masterEdit),
              ];
              const masterDelete = [
                'masterDelete',
                JSON.stringify(data?.masterDelete),
              ];
              const attendanceView = [
                'attendanceView',
                JSON.stringify(data?.attendanceView),
              ];
              const attendanceCreate = [
                'attendanceCreate',
                JSON.stringify(data?.attendanceCreate),
              ];
              const attendanceEdit = [
                'attendanceEdit',
                JSON.stringify(data?.attendanceEdit),
              ];
              const attendanceDelete = [
                'attendanceDelete',
                JSON.stringify(data?.attendanceDelete),
              ];
              const attendanceReportView = [
                'attendanceReportView',
                JSON.stringify(data?.attendanceReportView),
              ];
              const attendanceReportCreate = [
                'attendanceReportCreate',
                JSON.stringify(data?.attendanceReportCreate),
              ];
              const attendanceReportEdit = [
                'attendanceReportEdit',
                JSON.stringify(data?.attendanceReportEdit, JSON),
              ];
              const attendanceReportDelete = [
                'attendanceReportDelete',
                JSON.stringify(data?.attendanceReportDelete),
              ];
              const inwardView = [
                'inwardView',
                JSON.stringify(data?.inwardView),
              ];
              const inwardCreate = [
                'inwardCreate',
                JSON.stringify(data?.inwardCreate),
              ];
              const inwardEdit = [
                'inwardEdit',
                JSON.stringify(data?.inwardEdit),
              ];
              const inwardDelete = [
                'inwardDelete',
                JSON.stringify(data?.inwardDelete),
              ];
              const outwardView = [
                'outwardView',
                JSON.stringify(data?.outwardView),
              ];
              const outwardCreate = [
                'outwardCreate',
                JSON.stringify(data?.outwardCreate),
              ];
              const outwardEdit = [
                'outwardEdit',
                JSON.stringify(data?.outwardEdit),
              ];
              const outwardDelete = [
                'outwardDelete',
                JSON.stringify(data?.outwardDelete),
              ];
              const expensesView = [
                'expensesView',
                JSON.stringify(data?.expensesView),
              ];
              const expensesCreate = [
                'expensesCreate',
                JSON.stringify(data?.expensesCreate),
              ];
              const expensesEdit = [
                'expensesEdit',
                JSON.stringify(data?.expensesEdit),
              ];
              const expensesDelete = [
                'expensesDelete',
                JSON.stringify(data?.expensesDelete),
              ];

              const empMain = ['empMain', JSON.stringify(data?.empMain)];
              const empReportMain = [
                'empReportMain',
                JSON.stringify(data?.empReportMain),
              ];
              const attendanceMain = [
                'attendanceMain',
                JSON.stringify(data?.attendanceMain),
              ];
              const attendanceReportMain = [
                'attendanceReportMain',
                JSON.stringify(data?.attendanceReportMain),
              ];
              const usersMain = ['usersMain', JSON.stringify(data?.usersMain)];
              const masterMain = [
                'masterMain',
                JSON.stringify(data?.masterMain),
              ];
              const inwardMain = [
                'inwardMain',
                JSON.stringify(data?.inwardMain),
              ];
              const outwardMain = [
                'outwardMain',
                JSON.stringify(data?.outwardMain),
              ];
              const expensesMain = [
                'expensesMain',
                JSON.stringify(data?.expensesMain),
              ];
              navigation.navigate('drawer_root', {
                role: userData?.user?.role,
                id: userData?.user?.id,
                data,
              });
              resetForm({values: ''});

              try {
                await AsyncStorage.multiSet([
                  empView,
                  empCreate,
                  empEdit,
                  empDelete,
                  empReportView,
                  empReportCreate,
                  empReportEdit,
                  empReportDelete,
                  usersView,
                  usersCreate,
                  usersEdit,
                  usersDelete,
                  masterView,
                  masterCreate,
                  masterEdit,
                  masterDelete,
                  attendanceView,
                  attendanceCreate,
                  attendanceEdit,
                  attendanceDelete,
                  attendanceReportView,
                  attendanceReportCreate,
                  attendanceReportEdit,
                  attendanceReportDelete,
                  inwardView,
                  inwardCreate,
                  inwardEdit,
                  inwardDelete,
                  outwardView,
                  outwardCreate,
                  outwardEdit,
                  outwardDelete,
                  expensesView,
                  expensesCreate,
                  expensesEdit,
                  expensesDelete,
                  empMain,
                  empReportMain,
                  attendanceMain,
                  attendanceReportMain,
                  usersMain,
                  masterMain,
                  inwardMain,
                  outwardMain,
                  expensesMain,
                ]);
              } catch (err) {
                console.log('err', err);
              }
            });
          }
        }
      })
      .catch(error => {
        setOpenModal(false);
        if (error.response && error.response.status >= 400) {
          let errorMessage;
          const errorRequest = error.response.request;
          if (errorRequest && errorRequest.response) {
            errorMessage = JSON.parse(errorRequest.response).message;
          }
          alert(error.response.data.message);
        }
      });
  };
  return (
    <View style={styles.mainBody}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollStyle}>
        <Formik
          // validateOnChange={false}
          validateOnBlur={false}
          initialValues={{
            phone: '',
            password: '',
          }}
          validationSchema={loginSchema}
          onSubmit={(values, {resetForm}) => loginSubmit(values, {resetForm})}>
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            isValid,
            touched,
          }) => (
            <View>
              <KeyboardAvoidingView enabled>
                <View style={styles.cardView}>
                  <Image
                    source={require('../../Images/ssmSplashImage.png')}
                    style={styles.imageStyle}
                  />
                </View>
                <Text style={styles.label}>Phone Number</Text>
                <View style={styles.SectionStyle}>
                  <TextInput
                    style={styles.inputStyle}
                    name="phone"
                    value={values.phone}
                    defaultCode="IN"
                    placeholder="Phone Number"
                    keyboardType="numeric"
                    maxLength={10}
                    onChangeText={handleChange('phone')}
                    onBlur={handleBlur('phone')}
                  />
                </View>
                <HelperText
                  type="error"
                  style={styles.errorText}
                  visible={errors.phone}>
                  {touched.phone && errors.phone}
                </HelperText>

                <Text style={styles.label}>Password</Text>
                <View style={styles.passwordSection}>
                  <TextInput
                    style={styles.passwordText}
                    name="password"
                    value={values.password}
                    placeholder="Password"
                    secureTextEntry={passwordShown ? false : true}
                    onChangeText={handleChange('password')}
                    onBlur={handleBlur('password')}
                  />
                  <EyeIcon
                    name={passwordShown ? 'eye-slash' : 'eye'}
                    size={22}
                    color={'black'}
                    onPress={() => passwordVisibility()}
                  />
                </View>
                <HelperText
                  type="error"
                  visible={errors.password}
                  style={styles.errorText}>
                  {touched.password && errors.password}
                </HelperText>

                <View style={styles.SectionStyle}>
                  <TouchableOpacity
                    style={styles.buttonStyle}
                    activeOpacity={0.5}
                    onPress={handleSubmit}>
                    <Text style={styles.buttonTextStyle}>Login</Text>
                  </TouchableOpacity>
                </View>
                {/* <TouchableOpacity
                  onPress={() => navigation.navigate('forgot_password')}>
                  <Text style={styles.registerTextStyle}>
                    Forgot Password ?
                  </Text>
                </TouchableOpacity> */}
              </KeyboardAvoidingView>
            </View>
          )}
        </Formik>
      </ScrollView>
      <Modal
        animationType="fade"
        transparent={true}
        visible={openModal}
        onRequestClose={() => setOpenModal(false)}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <ActivityIndicator size={30} color={'#0D59A9'} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
    backgroundColor: 'white',
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  passwordText: {width: 280},
  passwordSection: {
    borderWidth: 1,
    borderColor: 'black',
    height: 45,
    width: '90%',
    borderRadius: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
    paddingLeft: 8,
    paddingRight: 15,
    marginTop: 3,
  },
  cardView: {
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  scrollStyle: {
    flex: 1,
    justifyContent: 'center',
  },
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
  },
  buttonStyle: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonTextStyle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
  },
  registerTextStyle: {
    color: '#0D59A9',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 14,
    alignSelf: 'center',
    padding: 10,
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
  imageStyle: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
  indicatorSec: {
    width: 50,
    height: 50,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 5,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    top: 10,
  },
  indicatorMain: {
    width: '100%',
    alignItems: 'center',
    height: 60,
    justifyContent: 'center',
  },
  centeredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.8,
  },
  modalView: {
    width: 80,
    height: 80,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});
