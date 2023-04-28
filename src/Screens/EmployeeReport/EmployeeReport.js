import React, {useEffect, useState} from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Alert,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  KeyboardAvoidingView,
  TextInput,
  Modal,
} from 'react-native';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import FileViewer from 'react-native-file-viewer';
import {useIsFocused} from '@react-navigation/native';
import XLSX from 'xlsx';
import RNFetchBlob from 'rn-fetch-blob';
import {styles} from '../../CascadingStyleSheet/commonStyles';
import {Formik, Form} from 'formik';
import * as yup from 'yup';
import {Appbar, TextInput as Input, HelperText} from 'react-native-paper';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import ArrowIcon from 'react-native-vector-icons/AntDesign';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function EmployeeReport() {
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [exceData, setExceData] = useState();
  const [isLoading, setIsLoading] = useState(false);
  // const [empData, setEmpData] = useState([]);
  const [open, setOpen] = useState(false);
  const isFocused = useIsFocused();
  const [cashAmt, setCashAmt] = useState();
  const [fromDatePicker, setFromDatePicker] = useState(false);
  const [fromDate, setFromDate] = useState();
  const [overallToDatePicker, setOverallToDatePicker] = useState(false);
  const [toDate, setToDate] = useState(new Date());
  const [reportId, setReportId] = useState();
  const [table, setTable] = useState([]);
  const [userRole, setUserRole] = useState('');
  const [bankAmtIcon, setBankAmtIcon] = useState(false);
  const [cashamt, setCashAmount] = useState(false);
  const [name, setName] = useState(false);
  const [dataAccess, setDataAccess] = useState('');
  const [changeData, setChangeData] = useState();
  const noReportContent = [['No Reports To Display...!']];
  const header = [
    <View style={style.center}>
      <Text style={style.textColor}>Emp Id</Text>
    </View>,
    <TouchableOpacity style={style.center} onPress={() => filterAlphaOrder()}>
      <Text style={style.textColor}>
        Name
        {name ? (
          <ArrowIcon name="arrowdown" size={12} color={'#fff'} />
        ) : (
          <ArrowIcon name="arrowup" size={12} color={'#fff'} />
        )}
      </Text>
    </TouchableOpacity>,
    <TouchableOpacity
      style={style.center}
      onPress={() => filteBankAmountOrder()}>
      <Text style={style.textColor}>Bank Amt</Text>
      {bankAmtIcon ? (
        <ArrowIcon name="arrowdown" size={12} color={'#fff'} />
      ) : (
        <ArrowIcon name="arrowup" size={12} color={'#fff'} />
      )}
    </TouchableOpacity>,
    <TouchableOpacity style={style.center} onPress={() => cashAmountOrder()}>
      <Text style={style.textColor}>Cash Amt</Text>
      {cashamt ? (
        <ArrowIcon name="arrowdown" size={12} color={'#fff'} />
      ) : (
        <ArrowIcon name="arrowup" size={12} color={'#fff'} />
      )}
    </TouchableOpacity>,
  ];

  let employeeData = table?.map((list, index) => {
    return [
      list?.Employee_Id,
      list?.Empoyee_Name ? list?.Empoyee_Name : '-',
      list?.Salary_Amount ? list?.Salary_Amount : '-',
      <TouchableOpacity
        style={style.amount}
        onPress={() => {
          if (userRole === 'super_admin' || dataAccess[0]?.empReportEdit) {
            setOpen(true);
            setCashAmt(list?.Cash_Amount);
            setReportId(list?.id);
          }
        }}>
        <Text style={style.createButton} key={index}>
          {list?.Cash_Amount ? list?.Cash_Amount : '-'}
        </Text>
      </TouchableOpacity>,
    ];
  });

  const filterAlphaOrder = async () => {
    if (name === true) {
      // genrateSalaryData();
      await setTable(changeData);

      const data = table?.sort((a, b) => {
        if (a.Empoyee_Name < b.Empoyee_Name) {
          return 1;
        }
        if (a.Empoyee_Name > b.Empoyee_Name) {
          return -1;
        }
        return 0;
      });
      setName(false);
      setTable([...data]);
    } else {
      // const data = await table?.sort((a, b) =>
      //   a.Empoyee_Name.localeCompare(b.Empoyee_Name),
      // );
      const data = table?.sort((a, b) => {
        if (a.Empoyee_Name < b.Empoyee_Name) {
          return -1;
        }
        if (a.Empoyee_Name > b.Empoyee_Name) {
          return 1;
        }
        return 0;
      });
      setTable([...data]);
      setName(true);
      setCashAmount(false);
      setBankAmtIcon(false);
    }
  };

  const filteBankAmountOrder = async () => {
    if (bankAmtIcon === true) {
      // setTable(changeData);
      const data = table?.sort((a, b) => {
        return b.Salary_Amount - a.Salary_Amount;
      });
      setTable([...data]);
      setBankAmtIcon(false);
    } else {
      // const data = table?.sort((a, b) => a.Salary_Amount - b.Salary_Amount);
      const data = table?.sort((a, b) => {
        return a.Salary_Amount - b.Salary_Amount;
      });
      setTable([...data]);
      setName(false);
      setCashAmount(false);
      setBankAmtIcon(true);
    }
  };

  const cashAmountOrder = async () => {
    if (cashamt === true) {
      const data = await table?.sort((a, b) => {
        return b.Cash_Amount - a.Cash_Amount;
      });
      setTable([...data]);
      // setTable(changeData);
      setCashAmount(false);
    } else {
      // const data = await table?.sort((a, b) => a.Cash_Amount - b.Cash_Amount);
      const data = await table?.sort((a, b) => {
        return a.Cash_Amount - b.Cash_Amount;
      });
      setTable([...data]);
      setName(false);
      setCashAmount(true);
      setBankAmtIcon(false);
    }
  };

  const fileDocs = async () => {
    try {
      // Create workbook and worksheet
      const workbook = XLSX.utils.book_new();
      const worksheet = XLSX.utils.json_to_sheet(exceData);
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
      // Convert workbook to binary format
      const excelData = XLSX.write(workbook, {
        bookType: 'xlsx',
        type: 'base64',
      });

      const downloads = RNFetchBlob.fs.dirs.DownloadDir;
      const fileName = 'Employee_Report.xlsx';
      const filePath = `${downloads}/${fileName}`;
      let fileIndex = 0;
      while (true) {
        if (fileIndex > 0) {
          // Add index to filename if file already exists
          fileNameWithIndex = `Employee_Report(${fileIndex}).xlsx`;
          filePathWithIndex = `${downloads}/${fileNameWithIndex}`;
        } else {
          fileNameWithIndex = fileName;
          filePathWithIndex = filePath;
        }

        const exists = await RNFetchBlob.fs.exists(filePathWithIndex);
        if (!exists) {
          // Write file to unique filename
          try {
            await RNFetchBlob.fs.writeFile(
              filePathWithIndex,
              excelData,
              'base64',
            );
            fileView(filePathWithIndex);
            break;
          } catch (error) {}
        } else {
          fileIndex++;
        }
      }

      // const path = RNFetchBlob.fs.dirs.DocumentDir + '/Employees_Report.xlsx';
      // // Write base64 data to file
      // RNFetchBlob.fs
      //   .writeFile(path, excelData, 'base64')
      //   .then(res => {
      //     fileView(path);
      //   })
      //   .catch(error => console.error(error));

      // let dirs = RNFetchBlob.fs.dirs;
      // RNFetchBlob.config({
      //   // response data will be saved to this path if it has access right.
      //   path: dirs.DocumentDir + '/path-to-file.anything',
      //   addAndroidDownloads: {
      //     useDownloadManager: true, // <-- this is the only thing required
      //     // Optional, override notification setting (default to true)
      //     // notification: true,
      //     // Optional, but recommended since android DownloadManager will fail when
      //     // the url does not contains a file extension, by default the mime type will be text/plain
      //     mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      //     description: 'File downloaded by download manager.',
      //   },
      // });
      // PDF converter

      // let options = {
      //   html: tableData,
      //   fileName: 'Employees List',
      //   base64: true,
      //   fileType: 'xml',
      // };

      // try {
      //   const results = await RNHTMLtoPDF.convert(options);
      //   fileView(results.filePath);
      // } catch (err) {
      //   console.error(err);
      // }
    } catch (err) {
      console.error(err);
    }
  };

  const fileView = filePath => {
    const path = FileViewer.open(filePath) // absolute-path-to-my-local-file.
      .then(() => {
        // success
      })
      .catch(error => {
        // error
      });
  };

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
    if (isFocused) {
      var date = new Date();
      const firstDate = new Date(date.getFullYear(), date.getMonth(), 1);
      setFromDate(firstDate);
    }
  }, [isFocused]);

  useEffect(() => {
    genrateSalaryData();
  }, [fromDate && toDate]);

  const updateCashAmount = (values, {resetForm}) => {
    setIsLoading(true);
    Api.patch(`/api/v1/employee/report/update/${reportId}`, {
      cashAmount: values.cashAmount,
    }).then(res => {
      setIsLoading(false);
      alert('Cash Amount Updated');
      genrateSalaryData();
      setOpen(false);
      resetForm({values: ''});
    });
  };

  // From Date
  const showFromDate = () => {
    setFromDatePicker(true);
  };

  const hideFromDatePicker = () => {
    setFromDatePicker(false);
  };

  const FromDateConfirm = date => {
    setFromDate(date);
    hideFromDatePicker();
  };

  // To Date
  const showToDate = () => {
    setOverallToDatePicker(true);
  };

  const hideToDate = () => {
    setOverallToDatePicker(false);
  };

  const ToDateConfirm = date => {
    setToDate(date);
    hideToDate();
  };

  const genrateSalaryData = () => {
    setIsLoading(true);
    Api.post('/api/v1/employee/report/create', {
      fromDate: fromDate,
      toDate: toDate,
    }).then(res => {
      const data = res?.data?.createData;
      // const filteredItems = data?.map(({name, empId, bankId, amount}) => ({
      const filteredItems = data?.map(
        ({cashAmount, employeeId, bankId, fromDate, toDate}) => ({
          Empoyee_Name: employeeId?.name,
          Employee_Id: employeeId?.empId,
          // Bank_Account_Name: bankId?.accountName,
          // Bank_Account_Number: bankId?.accountNumber,
          Salary_Amount: employeeId?.salaryAmount,
          Cash_Amount: cashAmount,
          // To_Date: toDate,
          // IFSC_Code: bankId?.ifscCode,
          // From_Date: fromDate,
        }),
      );
      const filteredItem = data?.map(({cashAmount, employeeId, id}) => ({
        Empoyee_Name: employeeId?.name,
        Employee_Id: employeeId?.empId,
        Salary_Amount: employeeId?.salaryAmount,
        Cash_Amount: cashAmount,
        id: id,
      }));
      setData(data);
      // setEmpData(data);
      setRefreshing(false);
      setIsLoading(false);
      // let newArray = filteredItems.map(item => {
      //   return {
      //     Name: item.name,
      //     Empoyee_Id: item.empId,
      //     Bank_Id: item.bankId?.accountNumber,
      //     Bank_Amount: item.amount,
      //     Cash_Amount: item.amount,
      //   };
      // });
      setExceData(filteredItems);
      setTable(filteredItem);
      setChangeData(filteredItem);
    });
  };

  const validation = yup.object().shape({
    cashAmount: yup.number().required('Cash Amount is required'),
  });

  return (
    <View style={style.contentMain}>
      {userRole === 'super_admin' || dataAccess[0]?.empReportView ? (
        <View style={{flex: 1, justifyContent: 'center'}}>
          {isLoading ? (
            <ActivityIndicator size={38} color={'#0D59A9'} />
          ) : (
            <View style={style.mainSec}>
              <TouchableOpacity
                style={style.editButton}
                onPress={() => fileDocs()}>
                <Text style={style.createButtonText}>View Excel</Text>
              </TouchableOpacity>
              <View
                style={{
                  flexDirection: 'row',
                  width: '100%',
                  justifyContent: 'space-between',
                  paddingBottom: 10,
                }}>
                <View style={{width: '48%'}}>
                  <TouchableOpacity
                    style={styles.overallInputStyle}
                    onPress={showFromDate}>
                    <IconCalendar name="calendar" size={18} color="#0D59A9" />
                    <Text
                      style={
                        fromDate
                          ? {paddingLeft: 10, color: 'black', fontSize: 15}
                          : {paddingLeft: 10, color: 'gray', fontSize: 13}
                      }>
                      {` ${
                        fromDate
                          ? moment(fromDate).format('DD MMM YYYY')
                          : 'Select From Date'
                      }`}
                    </Text>
                    <DateTimePickerModal
                      isVisible={fromDatePicker}
                      mode="date"
                      onConfirm={FromDateConfirm}
                      onCancel={hideFromDatePicker}
                      value={fromDate}
                      maximumDate={new Date()}
                      // minimumDate={fromDate}
                    />
                  </TouchableOpacity>
                </View>
                <View style={{width: '48%'}}>
                  <TouchableOpacity
                    style={
                      fromDate
                        ? styles.overallInputStyle
                        : styles.overallInputStyles
                    }
                    onPress={showToDate}
                    disabled={fromDate ? false : true}>
                    <IconCalendar name="calendar" size={18} color="#0D59A9" />
                    <Text
                      style={
                        toDate
                          ? {paddingLeft: 10, color: 'black', fontSize: 15}
                          : {paddingLeft: 10, color: 'gray', fontSize: 13}
                      }>
                      {` ${
                        toDate
                          ? moment(toDate).format('DD MMM YYYY')
                          : 'Select To Date'
                      }`}
                    </Text>
                    <DateTimePickerModal
                      isVisible={overallToDatePicker}
                      mode="date"
                      onConfirm={ToDateConfirm}
                      onCancel={hideToDate}
                      value={toDate}
                      maximumDate={new Date()}
                      minimumDate={fromDate}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <View>
                <TouchableOpacity
                  style={style.editButton}
                  onPress={() => genrateSalaryData()}>
                  <Text style={style.createButtonText}>Generate</Text>
                </TouchableOpacity>
              </View>

              <ScrollView
                keyboardShouldPersistTaps="handled"
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={() => {
                      setRefreshing(true);
                      genrateSalaryData();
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
                    flexArr={[0.7, 1.3, 1, 1]}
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
                        employeeData?.length > 0
                          ? employeeData
                          : noReportContent
                      }
                      flexArr={
                        employeeData?.length > 0 ? [0.7, 1.3, 1, 1] : [1]
                      }
                      textStyle={{
                        textAlign: 'center',
                        fontSize: 11,
                        height: 40,
                        textAlignVertical: 'center',
                      }}
                    />
                  </TableWrapper>
                </Table>
                <Modal animationType="slide" transparent={true} visible={open}>
                  <View style={style.editModal}>
                    <View style={style.modalView}>
                      <Formik
                        // validateOnChange={false}
                        validateOnBlur={false}
                        initialValues={{
                          cashAmount: cashAmt,
                        }}
                        validationSchema={validation}
                        onSubmit={(values, {resetForm}) =>
                          updateCashAmount(values, {resetForm})
                        }>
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
                            showsVerticalScrollIndicator={false}>
                            <KeyboardAvoidingView enabled>
                              <Text
                                style={{
                                  color: '#0D59A9',
                                  fontSize: 18,
                                  fontWeight: 'bold',
                                }}>
                                Edit Cash Amount
                              </Text>
                              <View style={style.SectionStyle}>
                                <TextInput
                                  style={styles.inputStyle}
                                  placeholder="Enter Cash Amount"
                                  keyboardType="numeric"
                                  name="cashAmount"
                                  onChangeText={handleChange('cashAmount')}
                                  onBlur={handleBlur('cashAmount')}
                                  value={values.cashAmount}
                                />
                                <HelperText
                                  type="error"
                                  visible={errors.cashAmount}
                                  style={styles.errorText}>
                                  {touched.cashAmount && errors.cashAmount}
                                </HelperText>
                                <View style={{flexDirection: 'row'}}>
                                  <TouchableOpacity
                                    style={{
                                      width: 100,
                                      height: 40,
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      backgroundColor: 'gray',
                                      borderRadius: 10,
                                      marginRight: 10,
                                      marginBottom: 10,
                                    }}
                                    onPress={() => {
                                      setOpen(false);
                                    }}>
                                    <Text
                                      style={{
                                        color: '#fff',
                                        fontWeight: 'bold',
                                      }}>
                                      Cancel
                                    </Text>
                                  </TouchableOpacity>
                                  <TouchableOpacity
                                    style={{
                                      width: 100,
                                      height: 40,
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      backgroundColor: '#0D59A9',
                                      borderRadius: 10,
                                      marginLeft: 10,
                                    }}
                                    onPress={handleSubmit}>
                                    <Text
                                      style={{
                                        color: '#fff',
                                        fontWeight: 'bold',
                                      }}>
                                      Update
                                    </Text>
                                  </TouchableOpacity>
                                </View>
                              </View>
                            </KeyboardAvoidingView>
                          </ScrollView>
                        )}
                      </Formik>
                    </View>
                  </View>
                </Modal>
                <View></View>
              </ScrollView>
            </View>
          )}
        </View>
      ) : null}
    </View>
  );
}

const style = StyleSheet.create({
  editModal: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 0,
    color: '#0D59A9',
    marginBottom: 5,
  },
  amount: {
    width: '90%',
    height: 30,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    margin: '5%',
    fontSize: 12,
  },
  modalView: {
    width: '90%',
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
  contentMain: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  mainSec: {
    padding: 20,
    paddingBottom: 0,
    paddingTop: 15,
    flex: 1,
  },
  SectionStyle: {
    width: '100%',
    paddingTop: 3,
    paddingBottom: 0,
  },
  editButton: {
    backgroundColor: '#0D59A9',
    width: 150,
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginBottom: 15,
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  createButton: {
    color: 'blue',
    fontWeight: 'bold',
    fontSize: 12,
    textDecorationLine: 'underline',
  },
  topSec: {
    backgroundColor: 'white',
    width: '100%',
    height: 45,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    marginBottom: 15,
  },
  textStyle: {
    width: '90%',
    paddingLeft: 15,
  },
  center: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 11,
  },
  textColor: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '500',
  },
});
