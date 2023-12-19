import moment from 'moment';
import React, {useEffect, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  FlatList,
  TextInput,
  RefreshControl,
} from 'react-native';
import {Card} from 'react-native-paper';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Row, Rows, Table, TableWrapper} from 'react-native-table-component';
import Edit from 'react-native-vector-icons/FontAwesome5';

export default function AttendanceList({navigation}) {
  const [attendanceData, setAttendanceData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchData, setSearchData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [dataAccess, setDataAccess] = useState('');
  const [userRole, setUserRole] = useState('');

  const isFocused = useIsFocused();

  const header = ['Name', 'Date', 'Status', 'Edit'];

  const noReportContent = [['No Records To Display...!']];

  const getUserAttendance = async () => {
    Api.get('api/v1/attendance/today/employee/report').then(res => {
      const attendanceData = res?.data?.attendanceData;
      console.log('attendanceData', attendanceData)
      setAttendanceData(attendanceData);
      setSearchData(attendanceData);
      setIsLoading(false);
      setRefreshing(false);
    });
  };

  const searchFilterFunction = text => {
    const newData = searchData.filter(item => {
      const itemData = `${item?.empName.toUpperCase()}`;

      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setAttendanceData(newData);
  };

  const headerData = attendanceData?.map(item => {
    return [
      item?.empName,
      item?.date,
      <View style={{alignItems: 'center', justifyContent: 'center'}}>
        <Text
          style={
            item?.type === 'present'
              ? styles.textType1
              : item?.type === 'absent'
              ? styles.textType2
              : styles.textType3
          }>
          {item?.type === 'present'
            ? 'Present'
            : item?.type === 'absent'
            ? 'Absent'
            : 'Leave'}
        </Text>
      </View>,
      <View>
        {userRole === 'super_admin' || dataAccess[0]?.hallMarkEdit ? (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('user_edit_attendance', {
                attendanceDetails: item,
              })
            }
            style={{alignItems: 'center', justifyContent: 'center'}}>
            <Edit name="edit" color={'#0D59A9'} size={14} />
          </TouchableOpacity>
        ) : (
          <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <Text>-</Text>
          </View>
        )}
      </View>,
    ];
  });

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
    if (isFocused) {
      getUserAttendance();
    }
    fetchData();

    return () => {
      setIsLoading(true);
    };
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      <View style={{flex: 1, justifyContent: 'center'}}>
        {isLoading ? (
          <ActivityIndicator size={38} color={'#0D59A9'} />
        ) : (
          <View style={styles.mainViewTwo}>
            <View style={styles.editSectionStyle}>
              {userRole === 'super_admin' || dataAccess[0]?.attendanceCreate ? (
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => navigation.navigate('create_attendance')}>
                  <Text style={styles.createButtonText}>+ Add Attendance</Text>
                </TouchableOpacity>
              ) : null}
            </View>
            {userRole === 'super_admin' ||
            dataAccess[0]?.attendanceView ||
            (dataAccess[0]?.attendanceEdit && attendanceData?.length > 0) ? (
              <View style={styles.topSec}>
                <IconUser name="search" size={18} color={'#0D59A9'} />
                <TextInput
                  placeholder="Search..."
                  onChangeText={values => {
                    searchFilterFunction(values);
                    setSearchValue(values);
                  }}
                  value={searchValue}
                  style={styles.textStyle}
                />
              </View>
            ) : null}
            {userRole === 'super_admin' || dataAccess[0]?.attendanceView ? (
              <View style={styles.containerView}>
                {attendanceData?.length > 0 ? (
                  <View style={{padding: 20, height: '95%'}}>
                    <Table borderStyle={{borderWidth: 1, borderColor: 'black'}}>
                      <Row
                        data={header}
                        style={{backgroundColor: '#0D59A9'}}
                        height={30}
                        flexArr={[1, 1, 1, 0.5]}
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
                              getUserAttendance();
                            }}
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
                              headerData?.length > 0 ? [1, 1, 1, 0.5] : [1]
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
                  </View>
                ) : (
                  // <FlatList
                  //   data={attendanceData.slice(0, limit)}
                  //   keyExtractor={(item, index) => {
                  //     index.toString();
                  //   }}
                  //   refreshControl={
                  //     <RefreshControl
                  //       refreshing={refreshing}
                  //       onRefresh={() => {
                  //         setRefreshing(true);
                  //         getUserAttendance();
                  //       }}
                  //     />
                  //   }
                  //   renderItem={item => {
                  //     return (
                  //       <View style={styles.cardContent}>
                  //         <Card style={styles.attendanceAbsentCard}>
                  //           <TouchableOpacity
                  //             style={
                  //               item?.item?.type === 'absent' ||
                  //               item?.item?.type === 'leave'
                  //                 ? styles.attendanceAbsentCard
                  //                 : styles.attendancePresentCard
                  //             }
                  //             // onPress={() => {
                  //             //   if (
                  //             //     userRole === 'super_admin' ||
                  //             //     dataAccess[0]?.attendanceEdit
                  //             //   ) {
                  //             //     navigation.navigate(
                  //             //       'edit_attendance_tab_root',
                  //             //       {
                  //             //         attendanceDetails: item?.item,
                  //             //         role: role,
                  //             //       },
                  //             //     );
                  //             //   }
                  //             // }}
                  //           >
                  //             <View style={styles.mainContent}>
                  //               <View style={styles.contentBottom}>
                  //                 <Text style={styles.contentText}>Name</Text>
                  //                 <Text style={styles.contentText}>Date</Text>
                  //                 {/* <Text style={styles.contentText}>
                  //                   Working Time
                  //                 </Text> */}
                  //                 <Text style={styles.contentText}>Status</Text>
                  //               </View>
                  //               <View style={{padding: 5}}>
                  //                 <Text style={styles.colonStyle}> :</Text>
                  //                 <Text style={styles.colonStyle}> :</Text>
                  //                 {/* <Text style={styles.colonStyle}> :</Text> */}
                  //                 <Text style={styles.colonStyle}> :</Text>
                  //               </View>
                  //               <View style={styles.contentBottom}>
                  //                 <Text style={styles.contentBottomOne}>
                  //                   {item?.item?.name}
                  //                 </Text>
                  //                 <Text style={styles.contentBottomOne}>
                  //                   {moment(item?.item?.date).format(
                  //                     'DD MMM YYYY',
                  //                   )}
                  //                 </Text>
                  //                 {/* <Text style={styles.contentBottomOne}>
                  //                   {item?.item?.loginTime} -{' '}
                  //                   {item?.item?.logoutTime}
                  //                 </Text> */}
                  //                 <Text style={styles.contentBottomOne}>
                  //                   Absent
                  //                 </Text>
                  //               </View>
                  //             </View>
                  //           </TouchableOpacity>
                  //         </Card>
                  //       </View>
                  //     );
                  //   }}
                  //   ListFooterComponent={renderLoader}
                  //   onEndReached={getLoader}
                  //   onEndReachedThreshold={0.5}
                  // />
                  <View style={styles.noContentView}>
                    <Text style={styles.noCOntentText}>
                      Today Attendance Yet To Be Created...!
                    </Text>
                  </View>
                )}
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
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  attendanceCard: {
    borderRadius: 10,
    elevation: 5,
    width: '90%',
    alignSelf: 'center',
    marginTop: 10,
    height: 130,
    backgroundColor: 'gray',
  },
  attendancePresentCard: {
    flex: 1,
    borderRadius: 10,
    justifyContent: 'center',
    paddingLeft: 10,
  },
  attendanceAbsentCard: {
    elevation: 5,
    width: '90%',
    alignSelf: 'center',
    marginTop: 15,
    height: 130,
    borderRadius: 10,
    backgroundColor: '#DCDCDC',
  },
  mainViewTwo: {flex: 1},
  editSectionStyle: {
    width: '100%',
    borderRadius: 10,
    padding: 20,
    paddingBottom: 0,
    justifyContent: 'center',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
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
  noContentView: {
    height: 500,
    width: '100%',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  contentSection: {
    width: 200,
    alignSelf: 'center',
    flexDirection: 'row',
  },
  contentALign: {color: 'black', padding: 5},
  noCOntentText: {fontSize: 16},
  contentBottom: {padding: 5, flexDirection: 'column'},
  contentBottomOne: {color: 'black', padding: 5},
  contentText: {color: 'black', fontWeight: 'bold', padding: 5},
  mainContent: {flexDirection: 'row'},
  imageRound: {height: 100, width: 100, borderRadius: 100},
  containerView: {height: '88%', flex: 1},
  colonStyle: {padding: 5, fontWeight: 'bold', paddingLeft: 0},
  topSec: {
    backgroundColor: '#fff',
    height: 45,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    margin: 20,
    marginBottom: 10,
  },
  textStyle: {
    width: '90%',
    paddingLeft: 15,
  },
  textType1: {
    fontWeight: 'bold',
    color: 'green',
  },
  textType2: {
    fontWeight: 'bold',
    color: 'red',
  },
  textType3: {
    fontWeight: 'bold',
    color: 'blue',
  },
});
