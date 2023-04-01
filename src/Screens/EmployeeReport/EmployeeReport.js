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
  TextInput,
} from 'react-native';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import {SUPER_ADMIN} from '../../Constants/role';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import FileViewer from 'react-native-file-viewer';
import {useIsFocused} from '@react-navigation/native';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import XLSX from 'xlsx';
import RNFetchBlob from 'rn-fetch-blob';
import {styles} from '../../CascadingStyleSheet/commonStyles';

export default function EmployeeReport() {
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const header = ['Emp Id', 'Name', 'Acc.No', 'Bank Amount', 'Cash Amount'];
  const [exceData, setExceData] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [empData, setEmpData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [open, setOpen] = useState(false);
  const isFocused = useIsFocused();

  const noReportContent = [['No Reports To Display...!']];

  const role = SUPER_ADMIN;

  let employeeData = data?.map((list, index) => {
    return [
      list?.empId,
      list?.name ? list?.name : '-',
      list?.bankId ? list?.bankId?.accountNumber : '-',
      list?.amount ? list?.amount : '-',
      <TouchableOpacity style={styles.editButton} onPress={() => setOpen(true)}>
        <Text style={styles.createButtonText}>
          {list?.amount ? list?.amount : '-'}
        </Text>
      </TouchableOpacity>,
    ];
  });

  // list?.amount ? list?.cash : '-',

  const tableData = `<html>
  <head>
    <style>
      body {
        font-family: 'Helvetica';
        font-size: 12px;
      }
      table {
        width: 100%;
        border-collapse: collapse;
      }
      th, td {
        border: 1px solid #000;
        padding: 5px;
      }
      th {
        background-color: #ccc;
      }
      h2 {
        align-items:center;
        justify-content: center;
        display: flex;
      }
      header {
        height:20px;
        align-items:center;
        justify-content: center;
        display: flex;
      }
      img {
        width:100px;
        height:100%;
        padding-top:0px;
      }
    </style>
  </head>
  <body>
  <header>
    <h1>Shanthi Swarna Mahal</h1>
  </header>
<h2>Employees List</h2>
<table>
  <tr>
    <th>Emp ID</th>
    <th>Emp Name</th>
    <th>Acc No</th>
    <th>Amount</th>
  </tr>
    ${data?.map(
      (item, index) => `
      <tr>
      <td>${index + 1}</td>
      <td>${item?.name ? item?.name : '-'}</td>
      <td>${
        item?.bankId?.accountNumber ? item?.bankId?.accountNumber : '-'
      }</td>
      <td>${item?.amount ? item?.amount : '-'}
      </tr>
      `,
    )}
</table>
  </body>
  </html>
  `;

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
      const path = RNFetchBlob.fs.dirs.DownloadDir + '/Employees_Report.xlsx';
      // Write base64 data to file
      RNFetchBlob.fs
        .writeFile(path, excelData, 'base64')
        .then(res => {
          fileVIew(path);
        })
        .catch(error => console.error(error));
      // PDF converter
      
      // let options = {
      //   html: tableData,
      //   fileName: 'Employees List',
      //   base64: true,
      //   fileType: 'xml',
      // };

      // try {
      //   const results = await RNHTMLtoPDF.convert(options);
      //   fileVIew(results.filePath);
      // } catch (err) {
      //   console.error(err);
      // }
    } catch (err) {
      console.error(err);
    }
  };

  const getUserEmployee = values => {
    Api.get(`api/v1/user/employee/list`, {
      params: {
        role: role,
        EmployeeReport: true,
      },
    }).then(res => {
      const employeeData = res?.data?.userData;
      setData(employeeData);
      const filteredItems = employeeData.map(
        ({name, empId, bankId, amount}) => ({
          name,
          empId,
          bankId,
          amount,
        }),
      );
      let newArray = filteredItems.map(item => {
        return {
          Name: item.name,
          Empoyee_Id: item.empId,
          Bank_Id: item.bankId?.accountNumber,
          Bank_Amount: item.amount,
          Cash_Amount: item.amount,
        };
      });
      setExceData(newArray);
      setEmpData(employeeData);
      setRefreshing(false);
      setIsLoading(false);
    });
  };

  const fileVIew = filePath => {
    const path = FileViewer.open(filePath) // absolute-path-to-my-local-file.
      .then(() => {
        // success
      })
      .catch(error => {
        // error
      });
  };

  const searchFilterFunction = text => {
    const newData = empData.filter(item => {
      const itemData = `${item.name.toUpperCase()}`;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setData(newData);
  };

  useEffect(() => {
    if (isFocused) {
      getUserEmployee();
    }
  }, [isFocused]);

  const updateCashAmount = (values, {resetForm}) => {
    console.log('values', values);
  };

  const validation = yup.object().shape({
    cashAmount: yup.string().required('Cash Amount is required'),
  });

  return (
    <View style={styles.contentMain}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={styles.mainSec}>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => fileDocs()}>
            <Text style={styles.createButtonText}>View PDF</Text>
          </TouchableOpacity>
          <View style={styles.topSec}>
            <IconUser name="search" size={18} color={'#0D59A9'} />
            <TextInput
              placeholder="Search Employee..."
              onChangeText={values => {
                searchFilterFunction(values);
                setSearchValue(values);
              }}
              value={searchValue}
              style={styles.textStyle}
            />
          </View>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => {
                  setRefreshing(true);
                  getUserEmployee();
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
                flexArr={[0.7, 1.3, 1.3, 0.7]}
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
                    employeeData?.length > 0 ? employeeData : noReportContent
                  }
                  flexArr={
                    employeeData?.length > 0 ? [0.7, 1.3, 1.3, 0.7] : [1]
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
              <View>Edit Cash Amount</View>
              <Formik
                // validateOnChange={false}
                validateOnBlur={false}
                initialValues={{
                  cashAmount: '',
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
                  <View>
                    <ScrollView
                      keyboardShouldPersistTaps="handled"
                      showsVerticalScrollIndicator={false}>
                      <KeyboardAvoidingView enabled>
                        <Text style={style.label}>Cash Amount</Text>
                        <View style={styles.SectionStyle}>
                          <TextInput
                            style={styles.inputStyle}
                            placeholder="Enter Cash Amount"
                            name="cashAmount"
                            onChangeText={handleChange('cashAmount')}
                            onBlur={handleBlur('cashAmount')}
                            value={values.cashAmount}
                          />
                        </View>
                        <HelperText
                          type="error"
                          visible={errors.cashAmount}
                          style={styles.errorText}>
                          {touched.cashAmount && errors.cashAmount}
                        </HelperText>
                        <View style={styles.createSectionStyle}>
                          <TouchableOpacity
                            style={styles.createButton}
                            onPress={() => setOpen(false)}>
                            <Text style={styles.createButtonText}>Cancel</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={styles.createButton}
                            onPress={handleSubmit}>
                            <Text style={styles.createButtonText}>Update</Text>
                          </TouchableOpacity>
                        </View>
                      </KeyboardAvoidingView>
                    </ScrollView>
                  </View>
                )}
              </Formik>
              {/* <View style={styles.centeredViewAudio}>
                <View style={styles.modalViewAudio}>
                  <Text
                    style={{color: 'black', fontSize: 18, fontWeight: 'bold'}}>
                    Are you sure want to "Logout" ?
                  </Text>
                  <View style={{flexDirection: 'row'}}>
                    <TouchableOpacity
                      style={{
                        width: 80,
                        height: 40,
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'gray',
                        borderRadius: 10,
                        margin: 30,
                        marginRight: 10,
                        marginBottom: 0,
                      }}
                      onPress={() => {
                        setOpenLogoutModal(false);
                      }}>
                      <Text style={{color: '#fff', fontWeight: 'bold'}}>
                        Cancel
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={{
                        width: 80,
                        height: 40,
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#D22B2B',
                        borderRadius: 10,
                        margin: 30,
                        marginLeft: 10,
                        marginBottom: 0,
                      }}
                      onPress={() => {
                        userLogout();
                        setOpenLogoutModal(false);
                      }}>
                      <Text style={{color: '#fff', fontWeight: 'bold'}}>
                        ok
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View> */}
            </Modal>
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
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
});
