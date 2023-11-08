import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Modal,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
} from 'react-native';
import {Row, Rows, Table, TableWrapper} from 'react-native-table-component';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from '../../Api';
import Edit from 'react-native-vector-icons/FontAwesome5';
import Trash from 'react-native-vector-icons/FontAwesome';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import moment from 'moment';

function TodaySocialMediaList(props) {
  const [refreshing, setRefreshing] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [dataAccess, setDataAccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);
  const [deleteModal, setDeleteModal] = useState(false);
  const [isDeleteId, setIsDeleteId] = useState();
  const [socialMediaData, setSocialMediaData] = useState([]);
  const [searchValue, setSearchValue] = useState('');

  const isFocused = useIsFocused();

  const header = ['Name', 'Number', 'Edit', 'Delete'];
  const noReportContent = [['No Reports To Display...!']];

  const searchFilterFunction = text => {
    const newData = socialMediaData.filter(item => {
      const name = item?.name?.toUpperCase() || ''; // Ensure name is a string
      const phoneNumber = (item?.phoneNumber || '').toString().toUpperCase(); // Ensure phoneNumber is a string

      const itemData = `${name} ${phoneNumber}`;
      const textData = text.toUpperCase();
      return itemData.indexOf(textData) > -1;
    });
    setData(newData);
  };

  const headerData = data.map(list => {
    return [
      list?.name,
      list?.phoneNumber,
      <View>
        {userRole === 'super_admin' || dataAccess[0]?.socialMediaEdit ? (
          <TouchableOpacity
            onPress={() => {
              props.navigation.navigate('socialmedia_edit', {
                id: list?.id,
              });
            }}
            style={{alignItems: 'center', justifyContent: 'center'}}>
            <Edit name="edit" color={'#0D59A9'} size={14} />
          </TouchableOpacity>
        ) : (
          <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <Text>-</Text>
          </View>
        )}
      </View>,
      <View>
        {userRole === 'super_admin' || dataAccess[0]?.socialMediaDelete ? (
          <TouchableOpacity
            onPress={() => {
              setDeleteModal(true);
              setIsDeleteId(list?.id);
            }}
            style={{alignItems: 'center', justifyContent: 'center'}}>
            <Trash name="trash" color={'#D22B2B'} size={15} />
          </TouchableOpacity>
        ) : (
          <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <Text>-</Text>
          </View>
        )}
      </View>,
    ];
  });

  const getSociaMediaList = () => {
    Api.get('/api/v1/socialmedia/get/today/list').then(res => {
      setData(res?.data?.data);
      setSocialMediaData(res?.data?.data);
      setIsLoading(false);
      setRefreshing(false);
    });
  };

  const handleDelete = () => {
    setIsLoading(true);
    Api.delete(`/api/v1/socialmedia/details/${isDeleteId}`).then(res => {
      setDeleteModal(false);
      alert('Deleted Successfully!!');
      getSociaMediaList();
      setIsLoading(false);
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
    getSociaMediaList();

    return () => {
      setIsLoading(true);
    };
  }, [isFocused]);
  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={styles.secView}>
          <View>
            {userRole === 'super_admin' || dataAccess[0]?.socialMediaCreate ? (
              <View style={styles.editSectionStyle}>
                <View
                  style={{
                    justifyContent: 'center',
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginLeft: 20,
                  }}>
                  <Text style={{fontWeight: 'bold'}}>Date : </Text>
                  <Text> {moment(Date.now()).format('DD MMM YYYY')}</Text>
                </View>
                <TouchableOpacity
                  onPress={() =>
                    props.navigation.navigate('socialmedia_create')
                  }
                  style={styles.editButton}>
                  <Text style={styles.createButtonText}>Create</Text>
                </TouchableOpacity>
              </View>
            ) : null}

            {userRole === 'super_admin' ||
            dataAccess[0]?.socialMediaView ||
            dataAccess[0]?.socialMediaEdit ||
            dataAccess[0]?.socialMediaDelete ? (
              <View style={styles.topSec}>
                <IconUser name="search" size={18} color={'#0D59A9'} />
                <TextInput
                  placeholder="Search ..."
                  onChangeText={values => {
                    searchFilterFunction(values);
                    setSearchValue(values);
                  }}
                  value={searchValue}
                  style={styles.textStyle}
                />
              </View>
            ) : null}
          </View>
          {userRole === 'super_admin' ||
          dataAccess[0]?.socialMediaView ||
          dataAccess[0]?.socialMediaEdit ||
          dataAccess[0]?.socialMediaDelete ? (
            <View style={{height: '79%'}}>
              <Table borderStyle={{borderWidth: 1, borderColor: 'black'}}>
                <Row
                  data={header}
                  style={{backgroundColor: '#0D59A9'}}
                  height={40}
                  flexArr={[2, 1, 0.8, 0.8]}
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
                        getSociaMediaList();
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
                        headerData?.length > 0 ? headerData : noReportContent
                      }
                      flexArr={headerData?.length > 0 ? [2, 1, 0.8, 0.8] : [1]}
                      textStyle={{
                        textAlign: 'center',
                        fontSize: 11,
                        height: 25,
                        textAlignVertical: 'center',
                      }}
                    />
                  </TableWrapper>
                </ScrollView>
              </Table>
            </View>
          ) : (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text>No Permission!</Text>
            </View>
          )}
        </View>
      )}

      <Modal
        animationType="fade"
        transparent={true}
        visible={deleteModal}
        onRequestClose={() => setDeleteModal(false)}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio1}>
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
                onPress={() => handleDelete()}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Ok</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default TodaySocialMediaList;

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: '#fff',
    flex: 1,
    justifyContent: 'center',
  },
  secView: {
    padding: 20,
    flex: 1,
  },
  editSectionStyle: {
    width: '100%',
    borderRadius: 5,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  modalViewAudio1: {
    width: 300,
    backgroundColor: 'white',
    borderRadius: 10,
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
  textStyle: {
    width: '90%',
    paddingLeft: 15,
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
    marginBottom: 20,
  },
});
