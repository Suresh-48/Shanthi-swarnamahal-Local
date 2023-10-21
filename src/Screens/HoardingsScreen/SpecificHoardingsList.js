import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  RefreshControl,
  Modal,
} from 'react-native';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Trash from 'react-native-vector-icons/FontAwesome';
import Edit from 'react-native-vector-icons/FontAwesome5';
import moment from 'moment';
import {useIsFocused} from '@react-navigation/native';
import Api from '../../Api';
import AsyncStorage from '@react-native-async-storage/async-storage';

function SpecificHoardingsList(props) {
  const [hoardingsDetails, setHoardingsDetails] = useState(
    props.route.params?.state,
  );
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [getDetails, setGetDetails] = useState('');
  const [deleteModal, setDeleteModal] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [dataAccess, setDataAccess] = useState('');
  const isFocused = useIsFocused();

  const header = [
    'Name',
    'F Date',
    'T Date',
    'Amount',
    'Size',
    'Edit',
    'Delete',
  ];

  const noReportContent = [['No Reports To Display...!']];

  let headerData = data?.map((list, index) => {
    return [
      list?.name,
      moment(list?.fromDate).format('DD MMM YYYY'),
      moment(list?.toDate).format('DD MMM YYYY'),
      list?.amount,
      list?.size ? list?.size : '-',
      <View>
        {userRole === 'super_admin' || dataAccess[0]?.hoardingsEdit ? (
          <TouchableOpacity
            onPress={() => {
              props.navigation.navigate('edit_hoardings_bill', list);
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
        {userRole === 'super_admin' || dataAccess[0]?.hoardingsDelete ? (
          <TouchableOpacity
            onPress={() => {
              setDeleteModal(true);
              setGetDetails(list);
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

  const getExpensesData = () => {
    Api.get(`/api/v1/hoardings/header/product/list/${hoardingsDetails?.id}`).then(
      res => {
        const data = res?.data?.productData;
        setData(data);
        setIsLoading(false);
      },
    );
  };

  const deleteParticularExpenses = id => {
    Api.delete(`/api/v1/hoardings/bill/${id}`).then(res => {
      setDeleteModal(false);
      getExpensesData();
      alert('Deleted');
    });
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const value = await AsyncStorage.getItem('dataAccess');
        if (value !== null) {
          const dataAccess = JSON.parse(value);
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
      getExpensesData();
    }
  }, [isFocused]);

  return (
    <View style={styles.mainDiv}>
      {isLoading ? (
        <View style={{flex: 1, justifyContent: 'center'}}>
          <ActivityIndicator size={38} color={'#0D59A9'} />
        </View>
      ) : (
        <View style={{padding: 20}}>
          <View
            style={{
              flexDirection: 'row',
              paddingBottom: 10,
              height: '5%',
            }}>
            <Text>Header Name :</Text>
            <Text style={{paddingLeft: 10, fontWeight: 'bold'}}>
              {hoardingsDetails?.hoardingsHeaderName}
            </Text>
          </View>
          <View style={{height: '93%'}}>
            <Table borderStyle={{borderWidth: 1, borderColor: 'black'}}>
              <Row
                data={header}
                style={{backgroundColor: '#0D59A9'}}
                height={40}
                flexArr={[1.5, 0.8, 0.8, 0.8, 0.8, 0.6, 0.6]}
                textStyle={{
                  textAlign: 'center',
                  fontSize: 10,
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
                      getExpensesData();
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
                    data={headerData?.length > 0 ? headerData : noReportContent}
                    flexArr={
                      headerData?.length > 0
                        ? [1.5, 0.8, 0.8, 0.8, 0.8, 0.6, 0.6]
                        : [1]
                    }
                    textStyle={{
                      textAlign: 'center',
                      fontSize: 11,
                      height: 35,
                      textAlignVertical: 'center',
                    }}
                  />
                </TableWrapper>
              </ScrollView>
            </Table>
          </View>
        </View>
      )}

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
                onPress={() => deleteParticularExpenses(getDetails?.id)}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Ok</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default SpecificHoardingsList;

const styles = StyleSheet.create({
  mainDiv: {flex: 1, backgroundColor: '#fff'},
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
});
