import React, {useEffect, useState} from 'react';
import {Formik} from 'formik';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import * as yup from 'yup';
import moment from 'moment';
import Icon from 'react-native-vector-icons/FontAwesome';
import {HelperText, TextInput as Input} from 'react-native-paper';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Api from '../../Api';
import {Dropdown} from 'react-native-element-dropdown';
import {Modal} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

function EditHallMark(props) {
  const [hallMarkTableId, setHallMarkTableId] = useState(
    props?.route?.params?.id,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [date, setDate] = useState();
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [openModel, setOpenModel] = useState(false);
  const [hallMarkName, setHallMarkName] = useState();
  const [hallMarkCategoryData, setHallMarkCategoryData] = useState([]);
  const [data, setData] = useState([]);
  const [userRole, setUserRole] = useState('');
  const [givenByData, setGivenByData] = useState([]);
  const [openGivenModel, setOpenGivenModel] = useState(false);
  const [givenByName, setGivenByName] = useState('');

  const staticData = [{givenByName: 'Create New Category'}];

  const givenByConcatData = staticData.concat(givenByData);

  const givenByCategoryData = givenByConcatData?.map(item => ({
    label: item?.givenByName,
    value: item?.givenByName,
    item: item,
    bold: item?.givenByName === 'Create New Category',
  }));

  const givenByRenderDropdownItem = item => {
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

  //Date
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const handleDateConfirm = date => {
    setDate(date);
    hideDatePicker();
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const updateHallMark = values => {
    setIsLoading(true);
    Api.patch(`/api/v1/hallmark/data/${hallMarkTableId}`, {
      date: date ? date : data?.date,
      hallMarkCenter: values.hallMarkCenter,
      itemName: values.itemName,
      type: values.type,
      pcs: values.pcs,
      givenBy: values.givenBy,
    }).then(res => {
      if (res?.status === 200) {
        setIsLoading(false);
        alert('Updated');
        props.navigation.navigate('hallmark_list');
      }
    });
  };

  const getSingleHallMark = () => {
    Api.get(`/api/v1/hallmark/data/${hallMarkTableId}`).then(res => {
      const data = res?.data?.data?.getOne;
      setData(data);
    });
  };

  const getHallMarkCategory = () => {
    Api.get('/api/v1/hallmark/category').then(res => {
      const hallMarkCategoryData = res?.data?.data?.data;
      setHallMarkCategoryData(hallMarkCategoryData);
    });
  };

  const createHallMarkCategory = () => {
    Api.post('/api/v1/hallmark/category', {
      categoryName: hallMarkName,
    }).then(res => {
      if (res?.status === 200) {
        getHallMarkCategory();
        setOpenModel(false);
        setHallMarkName('');
      } else {
        alert('Center name already exist');
      }
    });
  };

  const staticCategoryData = [
    {
      categoryName: 'Create New Hall Mark Center',
    },
  ];

  const concatData = staticCategoryData.concat(hallMarkCategoryData);

  const categoryData = concatData?.map(item => ({
    label: item.categoryName,
    value: item.categoryName,
    bold: item.categoryName === 'Create New Hall Mark Center',
  }));

  const renderDropdownItem = (item, index, isSelected) => {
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

  const typeData = [
    {label: 'Engraving', value: 'Engraving'},
    {label: 'Skin', value: 'Skin'},
    {label: 'Laser', value: 'Laser'},
    {label: 'HM', value: 'HM'},
    {label: 'OM', value: 'OM'},
    {label: 'HVID', value: 'HVID'},
  ];

  const validateSchema = yup.object().shape({
    hallMarkCenter: yup.string().required('Hall Mark Center'),
    itemName: yup.string().required('Item Name is Required'),
    type: yup.string().required('Type is Required'),
  });

  const createGivenByName = () => {
    Api.post('/api/v1/hallmark/given/by/name', {
      givenByName: givenByName,
    }).then(res => {
      setOpenGivenModel(false);
      alert(res?.data?.message);
      setGivenByName('');
      getAllGivenByNameData();
    });
  };

  const getAllGivenByNameData = () => {
    Api.get('/api/v1/hallmark/given/by/name').then(res => {
      const data = res?.data?.data?.data || [];
      setGivenByData(data);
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
    getHallMarkCategory();
    getSingleHallMark();
    getAllGivenByNameData();
  }, []);

  return (
    <View style={styles.mainView}>
      <Formik
        enableReinitialize={true}
        initialValues={{
          date: data?.date,
          hallMarkCenter: data?.hallMarkCenter,
          itemName: data?.itemName,
          type: data?.type,
          pcs: data?.pcs,
          givenBy: data?.givenBy,
        }}
        validationSchema={validateSchema}
        onSubmit={values => updateHallMark(values)}>
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          touched,
          setFieldValue,
        }) => (
          <View style={{flex: 1, justifyContent: 'center'}}>
            {isLoading ? (
              <ActivityIndicator size={38} color={'#0D59A9'} />
            ) : (
              <ScrollView
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}>
                <View style={styles.topStyle}>
                  <KeyboardAvoidingView enabled>
                    <Text style={styles.label}>Date</Text>
                    <View style={styles.SectionStyle}>
                      <TouchableOpacity
                        style={styles.dateInputStyle}
                        onPress={showDatePicker}>
                        <Icon name="calendar" size={22} color="#0D59A9" />
                        <Text
                          style={{
                            paddingLeft: 10,
                            color: 'black',
                            fontSize: 15,
                          }}>
                          {moment(date ? date : values.date).format(
                            'DD MMM YYYY',
                          )}
                        </Text>
                        <DateTimePickerModal
                          isVisible={isDatePickerVisible}
                          mode="date"
                          onConfirm={handleDateConfirm}
                          onCancel={hideDatePicker}
                          value={(values.date = date)}
                          maximumDate={Date.now()}
                          minimumDate={
                            userRole === 'super_admin' ? null : Date.now()
                          }
                        />
                      </TouchableOpacity>
                    </View>
                    <HelperText
                      type="error"
                      visible={!date ? errors.date : null}
                      style={styles.errorText}>
                      {touched.date && errors.date}
                    </HelperText>

                    <Text style={styles.label}>Select Hall Mark Center</Text>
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
                        data={categoryData ? categoryData : null}
                        search
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder="Select Hall Mark Center"
                        searchPlaceholder="Search..."
                        value={values.hallMarkCenter}
                        renderItem={renderDropdownItem}
                        onChange={e => {
                          if (e.label === 'Create New Hall Mark Center') {
                            setOpenModel(true);
                          } else {
                            setFieldValue('hallMarkCenter', e.label);
                          }
                        }}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.hallMarkCenter}
                      style={styles.errorText}>
                      {touched.hallMarkCenter && errors.hallMarkCenter}
                    </HelperText>

                    <Text style={styles.label}>Item Name</Text>
                    <View style={styles.SectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Item Name"
                        name="itemName"
                        onChangeText={handleChange('itemName')}
                        onBlur={handleBlur('itemName')}
                        value={values.itemName}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.itemName}
                      style={styles.errorText}>
                      {touched.itemName && errors.itemName}
                    </HelperText>

                    <Text style={styles.label}>Type</Text>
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
                        data={typeData}
                        search
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder="Select Type"
                        searchPlaceholder="Search..."
                        value={values.type}
                        onChange={e => {
                          setFieldValue('type', e.label);
                        }}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.type}
                      style={styles.errorText}>
                      {touched.type && errors.type}
                    </HelperText>

                    <Text style={styles.label}>PCS</Text>
                    <View style={styles.SectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="PCS"
                        name="pcs"
                        onChangeText={text => {
                          // Remove commas and dots from the input
                          const cleanedText = text.replace(/[,\.\-]/g, '');
                          handleChange('pcs')(cleanedText);
                        }}
                        onBlur={handleBlur('pcs')}
                        value={values.pcs}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.pcs}
                      style={styles.errorText}>
                      {touched.pcs && errors.pcs}
                    </HelperText>

                    <Text style={styles.label}>Given By</Text>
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
                        data={givenByCategoryData ? givenByCategoryData : null}
                        search
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder="Select... "
                        searchPlaceholder="Search..."
                        value={values.givenBy}
                        renderItem={givenByRenderDropdownItem}
                        onChange={e => {
                          if (e.label === 'Create New Category') {
                            setOpenGivenModel(true);
                          } else {
                            setFieldValue('givenBy', e.label);
                          }
                        }}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.givenBy}
                      style={styles.errorText}>
                      {touched.givenBy && errors.givenBy}
                    </HelperText>

                    <View style={styles.createSectionStyle}>
                      <TouchableOpacity
                        style={styles.createButton}
                        onPress={handleSubmit}>
                        <Text style={styles.createButtonText}>Create</Text>
                      </TouchableOpacity>
                    </View>
                  </KeyboardAvoidingView>
                </View>
              </ScrollView>
            )}
          </View>
        )}
      </Formik>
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
              placeholder="Enter Hall Mark Name"
              name="createHallMark"
              value={hallMarkName}
              onChangeText={e => setHallMarkName(e)}
            />
            <View style={styles.modView}>
              <TouchableOpacity
                style={styles.modBtn1}
                onPress={() => {
                  setOpenModel(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modBtn2}
                onPress={() => createHallMarkCategory()}>
                <Text style={styles.modTxt}>Create</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={openGivenModel}
        onRequestClose={() => {
          setOpenGivenModel(false);
        }}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={styles.txtLabel}>Category</Text>
            <TextInput
              style={styles.inputStyleDis}
              placeholder="Enter Hall Mark Name"
              name="createHallMark"
              value={givenByName}
              onChangeText={e => setGivenByName(e)}
            />
            <View style={styles.modView}>
              <TouchableOpacity
                style={styles.modBtn1}
                onPress={() => {
                  setOpenGivenModel(false);
                  setGivenByName('');
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modBtn2}
                onPress={() => createGivenByName()}>
                <Text style={styles.modTxt}>Create</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default EditHallMark;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topStyle: {marginTop: 10},
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
  },
  dateInputStyle: {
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
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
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
    color: '#A6A6A6',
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
  styleText: {fontSize: 15},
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
  inputSearchStyle: {
    height: 45,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  containerStyle: {
    borderWidth: 0.5,
    borderColor: 'black',
    borderRadius: 5,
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
    marginTop: 20,
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  centeredViewAudio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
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
