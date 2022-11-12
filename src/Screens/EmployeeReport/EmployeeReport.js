import React, {useEffect, useState} from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Alert,
  TouchableOpacity,
  Text,
} from 'react-native';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import {EMPLOYEE} from '../../Constants/role';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import FileViewer from 'react-native-file-viewer';
import RNFetchBlob from 'rn-fetch-blob';

export default function EmployeeReport() {
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const header = ['Emp.ID', 'Name', 'ACC.No', 'Amount'];

  const noReportContent = [['No Reports To Display...!']];

  const role = EMPLOYEE;

  let employeeData = data?.map(list => {
    console.log('list', list);
    return [
      list?.empId ? list?.empId : '-',
      list?.name ? list?.name : '-',
      list?.bankId ? list?.bankId?.accountNumber : '-',
      list?.amount ? list?.amount : '-',
    ];
  });

  const tableData = `  <html>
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
      h1 {
        align-items:center;
        justify-content: center;
        display: flex;
      }
      header {
        height:120px;
        align-items:center;
        justify-content: flex-end;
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
    <img src="https://shanthi-jeweller.s3.ap-south-1.amazonaws.com/media/jewel/request/design/636cf65ee7b568354f5be7f0-1668231307296.undefined" alt="Flowers in Chania"> 
  </header>
<h1>Employees List</h1>
<table>
  <tr>
    <th>Emp ID</th>
    <th>Emp Name</th>
    <th>Acc No</th>
    <th>Amount</th>
  </tr>
    ${data?.map(
      item => `
      <tr>
      <td>${item?.empId ? item?.empId : '-'}</td>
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
    let options = {
      html: tableData,
      fileName: 'test',
      base64: true,
    };

    try {
      const results = await RNHTMLtoPDF.convert(options);
      console.log('resultssss', results);
      Alert.alert('Alert Title', 'My Alert Msg', [
        {
          text: 'Cancel',
        },
        {text: 'OK', onPress: () => fetchPdf(results.filePath)},
      ]);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchPdf = async filePath => {
    const fileToUpload = filePath;
    const data = new FormData();
    data.append('fileUpload');
    data.append('fileUpload', fileToUpload);
    Api.post('/api/v1/jewel/request/design/pdf', {
      data: filePath,
    });
  };

  const getUserEmployee = values => {
    Api.get(`api/v1/user/employee/list`, {
      params: {
        role: role,
      },
    }).then(res => {
      const employeeData = res?.data?.userData;
      setData(employeeData);
      setRefreshing(false);
    });
  };

  // const fileVIew = filePath => {
  //   const path = FileViewer.open(filePath) // absolute-path-to-my-local-file.
  //     .then(() => {
  //       // success
  //     })
  //     .catch(error => {
  //       // error
  //     });
  // };

  useEffect(() => {
    getUserEmployee();
  }, []);

  return (
    <View style={styles.contentMain}>
      <View style={styles.mainSec}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{flex: 1}}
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
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => fileDocs()}>
            <Text style={styles.createButtonText}>Download Pdf</Text>
          </TouchableOpacity>
          <Table borderStyle={{borderWidth: 1, borderColor: 'black'}}>
            <Row
              data={header}
              style={{backgroundColor: '#0D59A9'}}
              height={40}
              flexArr={[1, 1, 1, 1]}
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
                data={employeeData?.length > 0 ? employeeData : noReportContent}
                flexArr={[1, 1, 1, 1]}
                textStyle={{
                  textAlign: 'center',
                  fontSize: 11,
                  height: 40,
                  textAlignVertical: 'center',
                }}
              />
            </TableWrapper>
          </Table>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contentMain: {
    flex: 1,
    backgroundColor: '#fff',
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
});
