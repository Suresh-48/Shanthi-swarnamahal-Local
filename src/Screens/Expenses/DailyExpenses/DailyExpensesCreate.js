import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
  RefreshControl,
} from 'react-native';
import Api from '../../../Api';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import AsyncStorage from '@react-native-async-storage/async-storage';

function DailyExpensesCreate() {
  const [openModal, setOpenModal] = useState(false);
  const [headerName, setHeaderName] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState([]);
  const [headerNameDetails, setHeaderNameDetails] = useState('');
  const [updateModal, setUpdateModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [expensesCreateAccess, setExpensesCreateAccess] = useState('');
  const [expensesViewAccess, setExpensesViewAccess] = useState('');
  const [expensesEditAccess, setExpensesEditAccess] = useState('');
  console.log('expensesEditAccess', expensesEditAccess);
  const [expensesDeleteAccess, setExpensesDeleteAccess] = useState('');

  const header = ['S.No', 'Name', 'Edit', 'Delete'];

  const noReportContent = [['No Reports To Display...!']];

  const postHeaderName = () => {
    Api.post('/api/v1/daily/expenses/create', {
      dailyExpensesHeaderName: headerName,
    })
      .then(res => {
        setOpenModal(false);
        getHeaderName();
        setHeaderName('');
        alert('Created Successfully');
      })
      .catch(error => {
        setHeaderName('');
        setOpenModal(false);
        if (error.response && error.response.status >= 400) {
          let errorMessage;
          const errorRequest = error.response.request;
          if (errorRequest && errorRequest.response) {
            errorMessage = JSON.parse(errorRequest.response).message;
          }
          alert('Already Exist!!');
        }
      });
  };

  const patchHeaderName = () => {
    Api.put(`/api/v1/daily/expenses/update/${headerNameDetails?.id}`, {
      dailyExpensesHeaderName: headerName,
    }).then(res => {
      setUpdateModal(false);
      getHeaderName();
      setHeaderName('');
      setHeaderNameDetails('');
      alert('Updated Successfully');
    });
  };

  const getHeaderName = () => {
    Api.get('/api/v1/daily/expenses/data').then(res => {
      const data = res?.data?.data;
      setData(data);
      setRefreshing(false);
    });
  };

  let headerData = data?.map((list, index) => {
    return [
      index + 1,
      list?.dailyExpensesHeaderName,
      <View>
        {userRole === 'super_admin' || expensesEditAccess === 'true' ? (
          <TouchableOpacity
            onPress={() => {
              setUpdateModal(true);
              setHeaderNameDetails(list);
            }}
            style={{alignItems: 'center', justifyContent: 'center'}}>
            <Text style={{fontSize: 12, color: 'blue', fontWeight: 'bold'}}>
              Edit
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <Text>-</Text>
          </View>
        )}
      </View>,
      <View>
        {userRole === 'super_admin' || expensesDeleteAccess === 'true' ? (
          <TouchableOpacity
            onPress={() => {
              setDeleteModal(true);
              setHeaderNameDetails(list);
            }}
            style={{alignItems: 'center', justifyContent: 'center'}}>
            <Text style={{fontSize: 12, color: '#D22B2B', fontWeight: 'bold'}}>
              Delete
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <Text>-</Text>
          </View>
        )}
      </View>,
    ];
  });

  const deleteHeaderName = id => {
    Api.delete(`/api/v1/daily/expenses/delete/${id}`).then(res => {
      setDeleteModal(false);
      getHeaderName();
      setHeaderName('');
      setHeaderNameDetails('');
      alert('Deleted Successfully');
    });
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const userRole = await AsyncStorage.getItem('role');
        const expensesCreateAccess = await AsyncStorage.getItem(
          'expensesCreate',
        );
        const expensesViewAccess = await AsyncStorage.getItem('expensesView');
        const expensesEditAccess = await AsyncStorage.getItem('expensesEdit');
        const expensesDeleteAccess = await AsyncStorage.getItem(
          'expensesDelete',
        );

        setUserRole(userRole);
        setExpensesCreateAccess(expensesCreateAccess);
        setExpensesViewAccess(expensesViewAccess);
        setExpensesEditAccess(expensesEditAccess);
        setExpensesDeleteAccess(expensesDeleteAccess);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
    getHeaderName();
  }, []);

  return (
    <View style={styles.mainDiv}>
      <View style={styles.secDiv}>
        <View style={styles.editSectionStyle}>
          {userRole === 'super_admin' || expensesViewAccess === 'true' ? (
            <TouchableOpacity
              onPress={() => setOpenModal(true)}
              style={styles.editButton}>
              <Text style={styles.createButtonText}>Create</Text>
            </TouchableOpacity>
          ) : null}
        </View>
        <View>
          {userRole === 'super_admin' || expensesViewAccess === 'true' ? (
            <ScrollView
              keyboardShouldPersistTaps="handled"
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={() => {
                    setRefreshing(true);
                    getHeaderName();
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
                  flexArr={[1, 1.4, 0.8, 0.8]}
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
                    data={headerData?.length > 0 ? headerData : noReportContent}
                    flexArr={[1, 1.4, 0.8, 0.8]}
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
          ) : null}
        </View>
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={openModal ? openModal : updateModal}
        onRequestClose={() => {
          openModal ? setOpenModal(false) : setUpdateModal(false);
          setHeaderName('');
        }}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={styles.txtLabel}>Header Name</Text>
            <TextInput
              style={styles.inputStyleDis}
              placeholder="Enter Header Name"
              name="createHeader"
              value={
                headerName
                  ? headerName
                  : headerNameDetails?.dailyExpensesHeaderName
              }
              onChangeText={e => setHeaderName(e)}
            />
            <View style={styles.modView}>
              <TouchableOpacity
                style={styles.modBtn1}
                onPress={() => {
                  if (openModal) {
                    setOpenModal(false);
                    setHeaderName('');
                  } else {
                    setUpdateModal(false);
                    setHeaderName('');
                    setHeaderNameDetails('');
                  }
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modBtn2}
                onPress={() => {
                  if (openModal) {
                    postHeaderName();
                  } else {
                    patchHeaderName();
                  }
                }}
                disabled={
                  openModal
                    ? headerName === ''
                      ? true
                      : false
                    : updateModal
                    ? headerName === ''
                      ? true
                      : false
                    : false
                }>
                <Text style={styles.modTxt}>
                  {openModal ? 'Create' : 'Update'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={deleteModal}
        onRequestClose={() => setDeleteModal(false)}>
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
                onPress={() => {
                  setDeleteModal(false);
                  setHeaderNameDetails('');
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Cancel</Text>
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
                onPress={() => deleteHeaderName(headerNameDetails?.id)}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Ok</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default DailyExpensesCreate;

const styles = StyleSheet.create({
  mainDiv: {flex: 1, backgroundColor: '#fff'},
  secDiv: {padding: 20, flex: 1, paddingBottom: 0},
  editSectionStyle: {
    width: '100%',
    marginBottom: 20,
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
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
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
  centeredViewAudio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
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
