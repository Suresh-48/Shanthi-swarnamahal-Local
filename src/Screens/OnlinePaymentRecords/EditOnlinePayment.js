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

function EditOnlinePayment() {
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
                  <KeyboardAvoidingView enabled></KeyboardAvoidingView>
                </View>
              </ScrollView>
            </View>
          )}
        </Formik>
      )}
    </View>
  );
}

export default EditOnlinePayment;
