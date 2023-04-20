import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  BackHandler,
  Alert,
  Platform,
  Modal,
} from 'react-native';
import Box from 'react-native-vector-icons/FontAwesome5';
import Document from 'react-native-vector-icons/FontAwesome';
import NoteBook from 'react-native-vector-icons/MaterialCommunityIcons';
import CancelIcon from 'react-native-vector-icons/Feather';
import Api from '../../Api';
import {useNavigationState} from '@react-navigation/native';

export default function HomeScreen({navigation}) {
  const [userRole, setUserRole] = useState('');
  const [employeeData, setEmployeeData] = useState([]);
  const [openLogoutModal, setOpenLogoutModal] = useState(false);
  const [openExpensesModal, setOpenExpensesModal] = useState(false);
  const [empMain, setEmpMain] = useState('');
  const [empReportMain, setEmpReportMain] = useState('');
  const [masterMain, setMasterMain] = useState('');
  const [usersMain, setUsersMain] = useState('');
  const [attendanceMain, setAttendanceMain] = useState('');
  const [attendanceReportMain, setAttendanceReportMain] = useState('');
  const [inwardMain, setInwardMain] = useState('');
  const [outwardMain, setOutwardMain] = useState('');
  const [expensesMain, setExpensesMain] = useState('');

  const dataList = [
    userRole === 'super_admin' || empMain === 'true'
      ? {
          key: '1',
          src: require('../../Images/EmployeesImg.png'),
          name: 'Employees',
        }
      : null,
    userRole === 'super_admin' || attendanceMain === 'true'
      ? {
          key: '2',
          src: '',
          name: 'Attendance',
        }
      : null,
    userRole === 'super_admin' || inwardMain === 'true'
      ? {
          key: '3',
          src: '',
          name: 'Inward',
        }
      : null,

    userRole === 'super_admin' || outwardMain === 'true'
      ? {
          key: '4',
          src: '',
          name: 'Outward',
        }
      : null,
    userRole === 'super_admin' || masterMain === 'true'
      ? {
          key: '5',
          src: '',
          name: 'Master',
        }
      : null,
    userRole === 'super_admin' || expensesMain === 'true'
      ? {
          key: '6',
          src: '',
          name: 'Expenses',
        }
      : null,
    userRole === 'super_admin' || usersMain === 'true'
      ? {
          key: '7',
          src: '',
          name: 'Users',
        }
      : null,
  ];

  const renderItem = ({item, index}) => {
    return (
      <View style={item.empty ? styles.invisibleCard : styles.renderCard}>
        <TouchableOpacity
          onPress={() =>
            item.key === '1'
              ? navigation.navigate('employee_list')
              : item.key === '2'
              ? navigation.navigate('attendance')
              : item.key === '3'
              ? navigation.navigate('product_inward_list')
              : item.key === '4'
              ? navigation.navigate('product_outward_list')
              : item.key === '5'
              ? navigation.navigate('master')
              : item.key === '6'
              ? setOpenExpensesModal(true)
              : item.key === '7'
              ? navigation.navigate('users_list')
              : null
          }
          style={
            item.empty ? styles.renderCardBtnInvisible : styles.renderCardBtn
          }>
          {item.key === '2' ? (
            <Box name="clipboard-list" size={45} />
          ) : item.key === '3' ? (
            <Box name="box" size={45} />
          ) : item.key === '4' ? (
            <Box name="box-open" size={40} />
          ) : item.key === '5' ? (
            <NoteBook name="mastodon" size={45} />
          ) : item.key === '6' ? (
            <NoteBook name="notebook-edit" size={45} />
          ) : item.key === '7' ? (
            <Document name="users" size={45} />
          ) : (
            <Image
              style={
                item.key === '1' ? styles.imageStyleOne : styles.imageStyleTwo
              }
              source={item.src}
            />
          )}
          <Text
            style={{
              padding: 10,
              paddingRight: 0,
              paddingLeft: 0,
              fontSize: 20,
              fontWeight: 'bold',
            }}>
            {item.name}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };
  const numColumns = 2;

  const formData = (dataList, numColumns) => {
    const totalRows = Math.floor(dataList.length / numColumns);
    let totalLastRows = dataList.length - totalRows * numColumns;

    while (totalLastRows !== 0 && totalLastRows !== numColumns) {
      dataList.push({key: 'blank', empty: true});
      totalLastRows++;
    }
    return dataList;
  };

  const getUserData = async () => {
    const userId = await AsyncStorage.getItem('userId');
    Api.get(`api/v1/user/employee/${userId}`).then(res => {
      const employeeData = res?.data?.userData[0]?.permissionModules[0];
      setEmployeeData(employeeData);
    });
  };

  //index to get index of home screen when index == 0 in navigation stack
  const index = useNavigationState(state => state.index);

  const backAction = () => {
    setOpenLogoutModal(true);
    return true;
  };

  useEffect(() => {
    getUserData();
    async function fetchData() {
      try {
        const userRole = await AsyncStorage.getItem('role');
        const empMain = await AsyncStorage.getItem('empMain');
        const empReportMain = await AsyncStorage.getItem('empReportMain');
        const usersMain = await AsyncStorage.getItem('usersMain');
        const masterMain = await AsyncStorage.getItem('masterMain');
        const attendanceMain = await AsyncStorage.getItem('attendanceMain');
        const attendanceReportMain = await AsyncStorage.getItem(
          'attendanceReportMain',
        );
        const inwardMain = await AsyncStorage.getItem('inwardMain');
        const outwardMain = await AsyncStorage.getItem('outwardMain');
        const expensesMain = await AsyncStorage.getItem('expensesMain');

        setUserRole(userRole);
        setEmpMain(empMain);
        setEmpReportMain(empReportMain);
        setUsersMain(usersMain);
        setMasterMain(masterMain);
        setAttendanceMain(attendanceMain);
        setAttendanceReportMain(attendanceReportMain);
        setInwardMain(inwardMain);
        setOutwardMain(outwardMain);
        setExpensesMain(expensesMain);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
    // if index==0 this is initial screen 'Home Screen'
    if (index == 0) {
      BackHandler.addEventListener('hardwareBackPress', backAction);
      return () =>
        BackHandler.removeEventListener('hardwareBackPress', backAction);
    }
  }, [index]);

  return (
    <View style={styles.mainView}>
      <View style={{marginTop: 10, padding: 10, paddingTop: 0}}>
        <FlatList
          data={formData(dataList, numColumns)}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          numColumns={numColumns}
          showsVerticalScrollIndicator={false}
        />
      </View>
      <Modal animationType="fade" transparent={true} visible={openLogoutModal}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={{color: 'black', fontSize: 18, fontWeight: 'bold'}}>
              Are you sure want to "Exit" ?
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
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Cancel</Text>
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
                  BackHandler.exitApp();
                  setOpenLogoutModal(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>ok</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="fade"
        transparent={true}
        visible={openExpensesModal}
        onRequestClose={() => setOpenExpensesModal(false)}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <View style={styles.iconMainStyle}>
              <CancelIcon
                name="x-circle"
                size={30}
                style={styles.iconStyle}
                onPress={() => {
                  setOpenExpensesModal(false);
                }}
              />
            </View>
            <View style={{width: '100%'}}>
              <View style={styles.btnDivOne}>
                <TouchableOpacity
                  style={styles.btn}
                  onPress={() => {
                    navigation.navigate('daily_expenses_tabRoot');
                    setOpenExpensesModal(false);
                  }}>
                  <Text style={styles.txt}>Daily Expenses</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.btnDivOne}>
                <TouchableOpacity
                  style={styles.btn}
                  onPress={() => {
                    navigation.navigate('amc_expenses_tabRoot');
                    setOpenExpensesModal(false);
                  }}>
                  <Text style={styles.txt}>AMC Expenses</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imageStyleOne: {
    width: 125,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  imageStyleTwo: {
    width: 50,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  imageStyleThree: {
    width: 55,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  renderCard: {
    flex: 1,
    margin: 15,
    marginTop: 0,
    height: 150,
    elevation: 7,
    borderRadius: 10,
    backgroundColor: '#d7edf9',
  },
  invisibleCard: {
    flex: 1,
    margin: 15,
    marginTop: 0,
    height: 150,
    backgroundColor: 'transparent',
  },
  renderCardBtn: {
    flex: 1,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  renderCardBtnInvisible: {
    flex: 1,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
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
  btn: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 80,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnDivOne: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    paddingBottom: 10,
  },
  txt: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 20,
  },
  iconMainStyle: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
  },
  iconStyle: {
    backgroundColor: 'black',
    borderRadius: 100,
    color: 'white',
  },
});
