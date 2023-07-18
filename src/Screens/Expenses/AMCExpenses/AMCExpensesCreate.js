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

function AMCExpensesCreate() {
  const [openModal, setOpenModal] = useState(false);
  const [headerName, setHeaderName] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState([]);
  const [headerNameDetails, setHeaderNameDetails] = useState('');
  const [updateModal, setUpdateModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);

  const header = ['S.No', 'Name', 'Edit', 'Delete'];

  const noReportContent = [['No Reports To Display...!']];

  const postHeaderName = () => {
    Api.post('/api/v1/amc/expenses/create', {
      amcExpensesHeaderName: headerName,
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
    Api.put(`/api/v1/amc/expenses/update/${headerNameDetails?.id}`, {
      amcExpensesHeaderName: headerName,
    }).then(res => {
      setUpdateModal(false);
      getHeaderName();
      setHeaderName('');
      setHeaderNameDetails('');
      alert('Updated Successfully');
    });
  };

  const getHeaderName = () => {
    Api.get('/api/v1/amc/expenses/data').then(res => {
      const data = res?.data?.data;
      setData(data);
      setRefreshing(false);
    });
  };

  let headerData = data?.map((list, index) => {
    return [
      index + 1,
      list?.amcExpensesHeaderName,
      <View>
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
      </View>,
      <View>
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
      </View>,
    ];
  });

  const deleteHeaderName = id => {
    Api.delete(`/api/v1/amc/expenses/delete/${id}`).then(res => {
      setDeleteModal(false);
      getHeaderName();
      setHeaderName('');
      setHeaderNameDetails('');
      alert('Deleted Successfully');
    });
  };

  useEffect(() => {
    getHeaderName();
  }, []);

  return (
    <View style={styles.mainDiv}>
      <View style={styles.secDiv}>
        <View style={styles.editSectionStyle}>
          <TouchableOpacity
            onPress={() => setOpenModal(true)}
            style={styles.editButton}>
            <Text style={styles.createButtonText}>Create</Text>
          </TouchableOpacity>
        </View>
        <View>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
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
                  data={headerData?.length > 0 ? headerData : noReportContent}
                  flexArr={[1, 1, 1, 1]}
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
                  : headerNameDetails?.amcExpensesHeaderName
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

export default AMCExpensesCreate;

const styles = StyleSheet.create({
  mainDiv: {flex: 1, backgroundColor: '#fff'},
  secDiv: {padding: 20, flex: 1,paddingBottom:0,},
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
