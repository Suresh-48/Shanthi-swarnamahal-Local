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
  ActivityIndicator,
  KeyboardAvoidingView,
} from 'react-native';
import {Formik} from 'formik';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from '../../Api';

function ExpensesCreate() {
  const [openModal, setOpenModal] = useState(false);
  const [headerName, setHeaderName] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState([]);
  const [headerNameDetails, setHeaderNameDetails] = useState('');
  const [updateModal, setUpdateModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [dataAccess, setDataAccess] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const header = ['S.No', 'Name', 'Edit', 'Delete'];

  const noReportContent = [['No Reports To Display...!']];

  const postHeaderName = values => {
    Api.post('/api/v1/expenses/create', {
      expensesHeaderName: values.headerName,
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
          alert('Name Already Exist!!');
        }
      });
  };

  const patchHeaderName = values => {
    Api.put(`/api/v1/expenses/update/${headerNameDetails?.id}`, {
      expensesHeaderName: values.headerName,
    })
      .then(res => {
        setUpdateModal(false);
        getHeaderName();
        setHeaderName('');
        setHeaderNameDetails('');
        alert('Updated Successfully');
      })
      .catch(error => {
        if (error.response && error.response.status >= 400) {
          let errorMessage;
          const errorRequest = error.response.request;
          if (errorRequest && errorRequest.response) {
            errorMessage = JSON.parse(errorRequest.response).message;
          }
          alert('Name Already Exist!!');
        }
      });
  };

  const getHeaderName = () => {
    Api.get('/api/v1/expenses/data').then(res => {
      const data = res?.data?.data;
      setData(data);
      setRefreshing(false);
      setIsLoading(false);
    });
  };

  let headerData = data?.map((list, index) => {
    return [
      index + 1,
      list?.expensesHeaderName,
      <View>
        {userRole === 'super_admin' || dataAccess[0]?.expensesEdit ? (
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
        {userRole === 'super_admin' || dataAccess[0]?.expensesDelete ? (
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
    Api.delete(`/api/v1/expenses/delete/${id}`).then(res => {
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
    getHeaderName();
    return () => {
      setIsLoading(true);
    };
  }, []);

  return (
    <View style={styles.mainDiv}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={{flex: 1}}>
          {userRole === 'super_admin' ||
          dataAccess[0]?.expensesCreate ||
          dataAccess[0]?.expensesEdit ||
          dataAccess[0]?.expensesDelete ? (
            <View style={styles.secDiv}>
              {userRole === 'super_admin' || dataAccess[0]?.expensesCreate ? (
                <View style={styles.editSectionStyle}>
                  <TouchableOpacity
                    onPress={() => setOpenModal(true)}
                    style={styles.editButton}>
                    <Text style={styles.createButtonText}>Create</Text>
                  </TouchableOpacity>
                </View>
              ) : null}
              <View style={{height: '82%'}}>
                {userRole === 'super_admin' ||
                dataAccess[0]?.expensesCreate ||
                dataAccess[0]?.expensesEdit ||
                dataAccess[0]?.expensesDelete ? (
                  <Table
                    borderStyle={{
                      borderWidth: 1,
                      borderColor: 'black',
                    }}>
                    <Row
                      data={header}
                      style={{backgroundColor: '#0D59A9'}}
                      height={40}
                      flexArr={[0.6, 1.4, 0.8, 0.8]}
                      textStyle={{
                        textAlign: 'center',
                        fontSize: 11,
                        color: '#fff',
                        fontWeight: 'bold',
                      }}
                    />
                    <ScrollView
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
                      }
                      showsVerticalScrollIndicator={false}>
                      <TableWrapper
                        borderStyle={{borderWidth: 1}}
                        style={{
                          flexDirection: 'row',
                        }}>
                        <Rows
                          data={
                            headerData?.length > 0
                              ? headerData
                              : noReportContent
                          }
                          flexArr={
                            headerData?.length > 0 ? [0.6, 1.4, 0.8, 0.8] : [1]
                          }
                          textStyle={{
                            textAlign: 'center',
                            fontSize: 11,
                            height: 30,
                            textAlignVertical: 'center',
                          }}
                        />
                      </TableWrapper>
                    </ScrollView>
                  </Table>
                ) : null}
              </View>
            </View>
          ) : null}
        </View>
      )}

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
            <Formik
              initialValues={{
                headerName: headerName
                  ? headerName
                  : headerNameDetails?.expensesHeaderName,
              }}
              onSubmit={values => {
                if (openModal) {
                  postHeaderName(values);
                } else {
                  patchHeaderName(values);
                }
              }}>
              {({handleChange, handleBlur, values, errors, handleSubmit}) => (
                <KeyboardAvoidingView enabled>
                  <View>
                    <Text style={styles.txtLabel}>Header Name</Text>
                    <TextInput
                      style={styles.inputStyleDis}
                      placeholder="Enter Header Name"
                      name="headerName"
                      value={values.headerName}
                      onChangeText={handleChange('headerName')}
                      onBlur={handleBlur('headerName')}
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
                        <Text style={{color: '#fff', fontWeight: 'bold'}}>
                          Cancel
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={
                          values.headerName ? styles.modBtn2 : styles.modBtn3
                        }
                        onPress={handleSubmit}
                        disabled={
                          openModal
                            ? values.headerName === ''
                              ? true
                              : false
                            : updateModal
                            ? values.headerName === ''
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
                </KeyboardAvoidingView>
              )}
            </Formik>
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

export default ExpensesCreate;

const styles = StyleSheet.create({
  mainDiv: {flex: 1, backgroundColor: '#fff', justifyContent: 'center'},
  secDiv: {padding: 20, flex: 1, paddingBottom: 0},
  editSectionStyle: {
    width: '100%',
    height: '10%',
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
  modBtn3: {
    width: 100,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    borderRadius: 5,
  },
  modTxt: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
