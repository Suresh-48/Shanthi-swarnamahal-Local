import React, {useEffect, useState} from 'react';
import {RefreshControl, ScrollView, StyleSheet, View} from 'react-native';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import {EMPLOYEE} from '../../Constants/role';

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

  useEffect(() => {
    getUserEmployee();
  }, []);

  return (
    <View style={styles.contentMain}>
      {console.log('data.length', data?.length)}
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
    flex: 1,
  },
});
