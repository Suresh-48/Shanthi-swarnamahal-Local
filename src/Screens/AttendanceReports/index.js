import React, {useEffect, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import IconUser from 'react-native-vector-icons/FontAwesome';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import {Modal} from 'react-native-paper';
import CancelIcon from 'react-native-vector-icons/Feather';

export default function AttendanceReports() {
  const [data, setData] = useState();
  const [openModal, setOpenModal] = useState(false);
  const [filterChange, setFilterChange] = useState(false);
  const header = ['Emp.ID', 'Name', 'No.of Working Days', 'No.of Leaves'];

  const getEmployeeData = values => {
    Api.get(`api/v1/user/employee/list`, {
      params: {
        role: 'employee',
         text:values
      },
    }).then(res => {
      const data = res?.data?.userData;
      setData(...data);
    });
  };

  let employeeData = data?.map(list => {
    return [list.empId, list.name, '-', '-'];
  });

  useEffect(() => {
    getEmployeeData();
  }, []);

  return (
    <View style={styles.contentMain}>
      <View style={styles.filterMain}>
        <View style={styles.topSec}>
          <TextInput
            placeholder="Search By Name Or ID"
            style={styles.textStyle}
            onChangeText={(values)=>getEmployeeData(values)}
          />
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          {filterChange ? (
            <IconUser
              name="filter"
              size={28}
              color={'#0D59A9'}
              onPress={() => setOpenModal(true)}
            />
          ) : (
            <CancelIcon
              name="filter"
              size={25}
              color={'#0D59A9'}
              onPress={() => {
                setFilterChange(true);
                setOpenModal(true);
              }}
            />
          )}
        </TouchableOpacity>
      </View>
      <View style={styles.container}>
        <ScrollView keyboardShouldPersistTaps="handled">
          <Table borderStyle={{borderWidth: 1, borderColor: 'black'}}>
            <Row
              data={header}
              style={{backgroundColor: 'lightgray'}}
              height={40}
              flexArr={[1, 1, 1, 1]}
              textStyle={{textAlign: 'center', fontSize: 13}}
            />
            <TableWrapper
              style={{
                flexDirection: 'row',
              }}>
              <Rows
                data={employeeData}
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
      <Modal
        animationType="slide"
        transparent={true}
        visible={openModal}
        onRequestClose={() => setOpenModal(false)}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.iconMainStyle}>
              <View style={styles.filterCenterTextView}>
                <Text style={styles.filterCenterText}>Apply Filter</Text>
              </View>
              <CancelIcon
                name="x-circle"
                size={30}
                style={styles.iconStyle}
                onPress={() => {
                  setOpenModal(false);
                  setFilterChange(false);
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  contentMain: {
    flex: 1,
    backgroundColor: '#fff',
  },
  filterMain: {
    padding: 15,
    height: 100,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  filterBtn: {
    backgroundColor: 'white',
    width: 50,
    height: 40,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {flex: 1, padding: 16, backgroundColor: '#fff'},
  wrapper: {
    flexDirection: 1,
  },
  centeredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalView: {
    width: 370,
    height: 370,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingTop: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  iconMainStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    borderBottomWidth: 0.5,
    borderBottomColor: 'gray',
    padding: 10,
    paddingTop: 0,
  },
  iconStyle: {
    backgroundColor: 'gray',
    borderRadius: 100,
    color: 'white',
  },
  filterCenterTextView: {
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    paddingLeft: 20,
  },
  filterCenterText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  topSec: {
    backgroundColor: 'white',
    width: '82%',
    height: 40,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  textStyle: {
    width: '90%',
    paddingLeft: 15,
  },
});
