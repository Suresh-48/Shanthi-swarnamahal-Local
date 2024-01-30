import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import {Dropdown} from 'react-native-element-dropdown';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import {Formik} from 'formik';
import {HelperText} from 'react-native-paper';
import * as yup from 'yup';
import Api from '../../Api';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';

export default function WipeData() {
  const [selectedModule, setSelectedModule] = useState(0);
  const [overallFromDatePicker, setOverallFromDatePicker] = useState(false);
  const [selectedOverallFromDate, setSelectedOverallFromDate] = useState('');
  const [overallToDatePicker, setOverallToDatePicker] = useState(false);
  const [selectedOverallToDate, setSelectedOverallToDate] = useState('');
  const [moduleData, setModuleData] = useState([]);
  const [moduleDataResult, setModuleDataResult] = useState([]);
  const [responseMessage, setResponseMessage] = useState();
  const [selectedModuleName, setSelectedModuleName] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [value, setValue] = useState(null);

  const data = [
    {label: 'Attendance', value: '0'},
    {label: 'Expenses', value: '1'},
  ];

  const errorHandlingSchema = yup.object().shape({
    user: yup
      .string()
      .typeError('Module is required')
      .required('Module is required'),
    selectedOverallFromDate: yup.string().required('From Date is required'),
    selectedOverallToDate: yup.string().required('To Date is required'),
  });

  const attendanceHeader = [
    'S.No',
    'Module Name',
    'Emp Id',
    'Emp Name',
    'Type',
  ];
  const expenseHeader = ['S.No', 'Module Name', 'Expenses', 'Date', 'Amount'];
  // const inwardHeader = [
  //   'S.No',
  //   'Module Name',
  //   'Product Name',
  //   'Total Qty',
  //   'Total Amt',
  // ];
  // const outwardHeader = [
  //   'S.No',
  //   'Module Name',
  //   'Category',
  //   'Product Name',
  //   'Date',
  // ];

  useEffect(() => {
    if (selectedModule == 0) {
      let attendanceData = moduleData?.map((list, index) => {
        const dateObject = new Date(list?.createdAt);
        const formattedDate = moment(dateObject).format('DD MMM YYYY');
        return [
          index + 1,
          selectedModuleName,
          list?.empId,
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text style={{fontSize: 10}}>{list?.empName}</Text>
          </View>,
          list?.type,
        ];
      });
      setModuleDataResult(attendanceData);
    } else if (selectedModule == 1) {
      let expenseData = moduleData?.map((list, index) => {
        const dateObject = new Date(list?.date);
        const formattedDate = moment(dateObject).format('DD MMM YYYY');
        return [
          index + 1,
          selectedModuleName,
          list?.headerId?.expensesHeaderName,
          formattedDate,
          list?.amount,
        ];
      });
      setModuleDataResult(expenseData);
    }
    // else if (selectedModule == 2) {
    //   let inwardData = moduleData?.map((list, index) => {
    //     const dateObject = new Date(list?.createdAt);
    //     return [
    //       index + 1,
    //       selectedModuleName,
    //       list?.productData && list.productData[0]?.name
    //         ? list.productData[0].name
    //         : null,
    //       list?.productData && list.productData[0]?.totalQty
    //         ? list.productData[0].totalQty
    //         : null,
    //       list?.productData && list.productData[0]?.totalCost
    //         ? list.productData[0].totalCost
    //         : null,
    //     ];
    //   });
    //   setModuleDataResult(inwardData);
    // } else if (selectedModule == 3) {
    //   let outwardData = moduleData?.map((list, index) => {
    //     const dateObject = new Date(list?.createdAt);
    //     const formattedDate = moment(dateObject).format('DD MMM YYYY');
    //     return [
    //       index + 1,
    //       selectedModuleName,
    //       list?.productId?.categoryName,
    //       list?.productId?.productName,
    //       list?.date,
    //     ];
    //   });
    //   setModuleDataResult(outwardData);
    // }
  }, [selectedModule, moduleData]);

  let header;
  if (selectedModule == 0) {
    header = attendanceHeader;
  } else if (selectedModule == 1) {
    header = expenseHeader;
  }
  //  else if (selectedModule == 2) {
  //   header = inwardHeader;
  // } else if (selectedModule == 3) {
  //   header = outwardHeader;
  // }
  else {
    header = attendanceHeader; // Default to attendanceHeader if selectedModule is not 0, 1, 2, or 3
  }

  const noReportContent = [['No Reports To Display...!']];

  const showOverallFromDate = () => {
    setOverallFromDatePicker(true);
  };

  const handleModuleChange = value => {
    setSelectedModule(value.value);
  };
  const handleOverallFromDateConfirm = date => {
    setSelectedOverallFromDate(date);
    hideOverallFromDate();
  };
  const hideOverallFromDate = () => {
    setOverallFromDatePicker(false);
  };
  const showOverallToDate = () => {
    setOverallToDatePicker(true);
  };
  const handleOverallToDateConfirm = date => {
    setSelectedOverallToDate(date);
    hideOverallToDate();
  };

  const hideOverallToDate = () => {
    setOverallToDatePicker(false);
  };
  const searchData = value => {
    setIsLoading(true);
    Api.get('/api/v1/module/get/data', {
      params: {
        moduleName: selectedModule,
        moduleFiled: selectedModuleName,
        fromDate: selectedOverallFromDate,
        toDate: selectedOverallToDate,
      },
    }).then(res => {
      setModuleData(res.data.data);
      setResponseMessage(res.data.message);
      setIsLoading(false);
    });
  };

  const confirmDelete = () => {
    setShowModal(false);
    Api.delete('/api/v1/module/delete/data', {
      params: {
        moduleName: selectedModule,
        moduleFiled: selectedModuleName,
        fromDate: selectedOverallFromDate,
        toDate: selectedOverallToDate,
      },
    }).then(res => {
      setSelectedModule(0);
      setSelectedModuleName('');
      setSelectedOverallFromDate('');
      setSelectedOverallToDate('');
      searchData();
    });
  };

  const cancelDelete = () => {
    setShowModal(false);
  };

  return (
    <View style={styles.contentMain}>
      {isLoading ? (
        <View>
          <Text style={{textAlign: 'center'}}>
            Please Wait we collecting our data!
          </Text>
          <ActivityIndicator size={38} color={'#0D59A9'} />
        </View>
      ) : (
        <View style={{flex: 1}}>
          <Formik
            initialValues={{
              selectedModule: selectedModuleName,
              selectedOverallFromDate: '',
              selectedOverallToDate: '',
            }}
            validationSchema={errorHandlingSchema}
            onSubmit={(values, {resetForm}) => {}}>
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
                <View style={{height: '34%'}}>
                  <View style={styles.filterMain}>
                    <View
                      style={{
                        padding: 5,
                        paddingLeft: 0,
                        paddingRight: 0,
                        paddingBottom: 0,
                        width: '100%',
                      }}>
                      <Text>Select Module</Text>
                      <Dropdown
                        style={styles.button1}
                        dropdownPosition="vertical"
                        placeholderStyle={styles.placeholderStyle1}
                        selectedTextStyle={styles.selectedTextStyle1}
                        itemTextStyle={styles.styleText}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle1}
                        data={data}
                        search
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder="Select Product"
                        searchPlaceholder="Search..."
                        value={value}
                        onChange={e => {
                          setValue(e.value);
                          handleModuleChange(e);
                          setFieldValue('selectedModule', e.value);
                          setModuleDataResult([]);
                          setModuleData([]);
                          setSelectedOverallFromDate('');
                          setSelectedOverallToDate('');
                        }}
                      />
                      <HelperText
                        type="error"
                        visible={!selectedModule ? errors.selectedModule : null}
                        style={styles.errorText}>
                        {touched.selectedModule && errors.selectedModule}
                      </HelperText>
                    </View>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      width: '100%',
                      justifyContent: 'space-between',
                    }}>
                    <View style={{width: '48%', paddingLeft: 20}}>
                      <Text style={styles.label}>From Date</Text>
                      <TouchableOpacity
                        style={styles.overallInputStyle}
                        onPress={showOverallFromDate}>
                        <IconCalendar
                          name="calendar"
                          size={18}
                          color="#0D59A9"
                        />
                        <Text
                          style={
                            selectedOverallFromDate
                              ? {paddingLeft: 10, color: 'black', fontSize: 15}
                              : {paddingLeft: 10, color: 'gray', fontSize: 13}
                          }>
                          {` ${
                            selectedOverallFromDate
                              ? moment(selectedOverallFromDate).format(
                                  'DD MMM YYYY',
                                )
                              : 'Select From Date'
                          }`}
                        </Text>
                        <DateTimePickerModal
                          isVisible={overallFromDatePicker}
                          mode="date"
                          onConfirm={handleOverallFromDateConfirm}
                          onCancel={hideOverallFromDate}
                          value={selectedOverallFromDate}
                          maximumDate={new Date()}
                        />
                      </TouchableOpacity>
                      <HelperText
                        type="error"
                        visible={
                          !selectedOverallFromDate
                            ? errors.selectedOverallFromDate
                            : null
                        }
                        style={styles.errorText}>
                        {touched.selectedOverallFromDate &&
                          errors.selectedOverallFromDate}
                      </HelperText>
                    </View>
                    <View style={{width: '48%', paddingRight: 20}}>
                      <Text style={styles.label}>To Date</Text>
                      <TouchableOpacity
                        style={styles.overallInputStyle}
                        onPress={showOverallToDate}>
                        <IconCalendar
                          name="calendar"
                          size={18}
                          color="#0D59A9"
                        />
                        <Text
                          style={
                            selectedOverallToDate
                              ? {paddingLeft: 10, color: 'black', fontSize: 15}
                              : {paddingLeft: 10, color: 'gray', fontSize: 13}
                          }>
                          {` ${
                            selectedOverallToDate
                              ? moment(selectedOverallToDate).format(
                                  'DD MMM YYYY',
                                )
                              : 'Select To Date'
                          }`}
                        </Text>
                        <DateTimePickerModal
                          isVisible={overallToDatePicker}
                          mode="date"
                          onConfirm={handleOverallToDateConfirm}
                          onCancel={hideOverallToDate}
                          value={selectedOverallToDate}
                          maximumDate={Date.now()}
                        />
                      </TouchableOpacity>
                      <HelperText
                        type="error"
                        visible={
                          !selectedOverallToDate
                            ? errors.selectedOverallToDate
                            : null
                        }
                        style={styles.errorText}>
                        {touched.selectedOverallToDate &&
                          errors.selectedOverallToDate}
                      </HelperText>
                    </View>
                  </View>
                  <View
                    style={{
                      alignItems: 'flex-end',
                      paddingRight: 20,
                    }}>
                    <TouchableOpacity
                      onPress={() => searchData()}
                      style={{
                        height: 40,
                        width: 120,
                        backgroundColor:
                          selectedOverallFromDate &&
                          selectedOverallToDate &&
                          selectedModule
                            ? '#0D59A9'
                            : 'gray',
                        borderRadius: 5,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      disabled={
                        selectedOverallFromDate &&
                        selectedOverallToDate &&
                        selectedModule
                          ? false
                          : true
                      }>
                      <Text style={styles.applyText}>Search</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={{justifyContent: 'center', padding: 10}}>
                    {moduleDataResult?.length > 0 ? (
                      <Text
                        style={{color: 'red', fontSize: 13, paddingLeft: 10}}>
                        {responseMessage} : {moduleDataResult.length}
                      </Text>
                    ) : null}
                  </View>
                </View>
                <View style={styles.container}>
                  <ScrollView
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                      <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => {
                          setRefreshing(true);
                        }}
                        colors={['#0D59A9']}
                        progressBackgroundColor="#fff"
                      />
                    }>
                    <Table borderStyle={{borderWidth: 1, borderColor: 'black'}}>
                      <Row
                        data={header}
                        style={{backgroundColor: '#0D59A9'}}
                        height={40}
                        flexArr={[0.5, 1, 1, 1.5, 0.8]}
                        textStyle={{
                          textAlign: 'center',
                          fontSize: 11,
                          color: '#fff',
                          fontWeight: 'bold',
                        }}
                      />
                      <TableWrapper
                        style={{
                          flexDirection: 'row',
                        }}>
                        <Rows
                          data={
                            moduleDataResult?.length > 0
                              ? moduleDataResult
                              : noReportContent
                          }
                          flexArr={
                            moduleDataResult?.length > 0
                              ? [0.5, 1, 1, 1.5, 0.8]
                              : [1]
                          }
                          textStyle={{
                            textAlign: 'center',
                            fontSize: 11,
                            height: 40,
                            textAlignVertical: 'center',
                          }}
                          style={{height: 30}}
                        />
                      </TableWrapper>
                    </Table>
                  </ScrollView>
                </View>
                <View
                  style={{
                    backgroundColor: '#dddddd',
                    height: '10%',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <TouchableOpacity
                    onPress={() => setShowModal(true)}
                    style={{
                      marginLeft: 40,
                      height: 40,
                      width: '80%',
                      backgroundColor:
                        moduleDataResult.length > 0 ? '#0D59A9' : 'gray',
                      borderRadius: 5,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    disabled={
                      selectedOverallFromDate &&
                      selectedOverallToDate &&
                      selectedModule
                        ? false
                        : true
                    }>
                    <Text style={styles.applyText}>Delete</Text>
                  </TouchableOpacity>
                </View>
                <Modal
                  animationType="slide"
                  transparent={true}
                  visible={showModal}
                  onRequestClose={() => setShowModal(false)}>
                  <View style={styles.centeredViewAudio}>
                    <View style={styles.modalViewAudio}>
                      <Text style={{fontSize: 16, padding: 10}}>
                        Are you sure want to Delete?
                      </Text>
                      <View style={{flexDirection: 'row'}}>
                        <TouchableOpacity
                          style={{
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 100,
                            height: 40,
                            borderRadius: 5,
                            backgroundColor: 'gray',
                            margin: 5,
                          }}
                          onPress={cancelDelete}>
                          <Text style={{color: '#fff', fontWeight: 'bold'}}>
                            Cancel
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={{
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 100,
                            height: 40,
                            borderRadius: 5,
                            backgroundColor: '#D22B2B',
                            margin: 5,
                          }}
                          onPress={confirmDelete}>
                          <Text style={{color: '#fff', fontWeight: 'bold'}}>
                            Ok
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </Modal>
              </View>
            )}
          </Formik>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contentMain: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    color: '#0D59A9',
  },
  centeredViewAudio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
  },
  container: {
    height: '56%',
    width: '100%',
    padding: 20,
    paddingTop: 0,
    paddingBottom: 10,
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
  button1: {
    height: 45,
    borderRadius: 5,
    paddingLeft: 10,
    paddingRight: 10,
    color: 'black',
    borderWidth: 1,
    borderColor: 'gray',
    fontSize: 1,
    marginTop: 5,
  },
  placeholderStyle1: {
    fontSize: 12,
    color: '#A6A6A6',
  },
  selectedTextStyle1: {
    fontSize: 11,
    color: 'black',
  },
  styleText: {
    fontSize: 12,
    color: 'black',
  },
  inputSearchStyle: {
    height: 45,
    fontSize: 12,
  },
  iconStyle1: {
    width: 20,
    height: 20,
  },
  filterMain: {
    padding: 20,
    paddingTop: 20,
    paddingBottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  overallInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 40,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  applyText: {color: 'white', fontSize: 15, fontWeight: 'bold'},
});
