import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useRef, useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  BackHandler,
  Modal,
  ScrollView,
  Animated,
} from 'react-native';
import Box from 'react-native-vector-icons/FontAwesome5';
import FoodAndSnacks from 'react-native-vector-icons/Ionicons';
import Document from 'react-native-vector-icons/FontAwesome';
import NoteBook from 'react-native-vector-icons/MaterialCommunityIcons';
import Service from 'react-native-vector-icons/MaterialIcons';
import {useNavigationState} from '@react-navigation/native';

export default function HomeScreen({navigation}) {
  const [userRole, setUserRole] = useState('');
  const [openLogoutModal, setOpenLogoutModal] = useState(false);
  const [dataAccess, setDataAccess] = useState('');

  const dataList = [
    userRole === 'super_admin' || dataAccess[0]?.empMain
      ? {
          key: '1',
          src: require('../../Images/EmployeesImg.png'),
          iconName: '',
          name: 'Employees',
        }
      : null,
    userRole === 'super_admin' || dataAccess[0]?.attendanceMain
      ? {
          key: '2',
          src: '',
          iconName: 'clipboard-list',
          name: 'Attendance',
        }
      : null,
    userRole === 'super_admin' || dataAccess[0]?.inwardMain
      ? {
          key: '3',
          src: '',
          iconName: 'box-open',
          name: 'Inward',
        }
      : null,

    userRole === 'super_admin' || dataAccess[0]?.outwardMain
      ? {
          key: '4',
          src: '',
          iconName: 'box-open',
          name: 'Outward',
        }
      : null,
    userRole === 'super_admin' || dataAccess[0]?.masterMain
      ? {
          key: '5',
          src: '',
          iconName: 'mastodon',
          name: 'Master',
        }
      : null,
    userRole === 'super_admin' || dataAccess[0]?.expensesMain
      ? {
          key: '6',
          src: '',
          iconName: 'notebook-edit',
          name: 'Expenses',
        }
      : null,
    userRole === 'super_admin' || dataAccess[0]?.usersMain
      ? {
          key: '7',
          src: '',
          iconName: 'users',
          name: 'Users',
        }
      : null,
    userRole === 'super_admin' || dataAccess[0]?.hoardingsMain
      ? {
          key: '8',
          src: '',
          iconName: '',
          name: 'Hoardings',
        }
      : null,
    userRole === 'super_admin' || dataAccess[0]?.servicesMain
      ? {
          key: '9',
          src: '',
          iconName: '',
          name: 'Services',
        }
      : null,
    userRole === 'super_admin' || dataAccess[0]?.hallMarkMain
      ? {
          key: '10',
          src: require('../../Images/hallMark.png'),
          iconName: '',
          name: 'Hall Mark',
        }
      : null,
    userRole === 'super_admin' || dataAccess[0]?.socialMediaMain
      ? {
          key: '11',
          src: require('../../Images/socialmedia.png'),
          iconName: '',
          name: 'Social Media',
        }
      : null,

    userRole === 'super_admin' || dataAccess[0]?.foodAndSnacksMain
      ? {
          key: '12',
          src: '',
          iconName: '',
          name: 'Food and Snacks',
        }
      : null,

    userRole === 'super_admin' || dataAccess[0]?.OGcalcMain
      ? {
          key: '13',
          src: '',
          iconName: '',
          name: 'OG Calculator',
        }
      : null,
  ];

  //index to get index of home screen when index == 0 in navigation stack
  const index = useNavigationState(state => state.index);

  const backAction = () => {
    setOpenLogoutModal(true);
    return true;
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

    // if index==0 this is initial screen 'Home Screen'
    if (index == 0) {
      BackHandler.addEventListener('hardwareBackPress', backAction);
      return () =>
        BackHandler.removeEventListener('hardwareBackPress', backAction);
    }
  }, [index]);

  const filteredDataList = dataList.filter(item => item !== null);

  const logoOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate the logo from bottom to top
    Animated.timing(logoOpacity, {
      toValue: 1,
      duration: 1000, // Adjust the duration as needed
      useNativeDriver: false, // Set to true if using native driver is required
    }).start();
  }, []);

  return (
    <View style={styles.mainView}>
      <Animated.View
        style={{
          opacity: logoOpacity,
          transform: [
            {
              translateY: logoOpacity.interpolate({
                inputRange: [0, 1],
                outputRange: [50, 0], // Adjust the initial and final positions as needed
              }),
            },
          ],
        }}>
        <ScrollView>
          <View style={{paddingTop: 10}}>
            <View style={{height: '100%'}}>
              <View
                style={{
                  width: '100%',
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  justifyContent: 'space-evenly',
                }}>
                {filteredDataList.map(item => (
                  <TouchableOpacity
                    style={{
                      height: 90,
                      width: '40%',
                      backgroundColor: '#fff',
                      justifyContent: 'center',
                      alignItems: 'center',
                      elevation: 2,
                      borderRadius: 10,
                      marginBottom: 20,
                    }}
                    onPress={() =>
                      item?.key === '1'
                        ? navigation.navigate('employee_list')
                        : item?.key === '2'
                        ? navigation.navigate('attendance')
                        : item?.key === '3'
                        ? navigation.navigate('inward_tab_root')
                        : item?.key === '4'
                        ? navigation.navigate('product_outward_list')
                        : item?.key === '5'
                        ? navigation.navigate('master')
                        : item?.key === '6'
                        ? navigation.navigate('expenses')
                        : item?.key === '7'
                        ? navigation.navigate('users_list')
                        : item?.key === '8'
                        ? navigation.navigate('hoardings_screen')
                        : item?.key === '9'
                        ? navigation.navigate('services_list')
                        : item?.key === '10'
                        ? navigation.navigate('hallmark_list')
                        : item?.key === '11'
                        ? navigation.navigate('socialmedia_list')
                        : item?.key === '12'
                        ? navigation.navigate('foodandsnacks_tab')
                        : item?.key === '13'
                        ? navigation.navigate('og_calculator')
                        : null
                    }>
                    <View
                      style={{
                        justifyContent: 'space-evenly',
                        alignItems: 'center',
                        height: '100%',
                      }}>
                      <Text style={{fontWeight: 'bold'}}>{item?.name}</Text>

                      {item?.key === '2' ? (
                        <Box name="clipboard-list" size={30} />
                      ) : item?.key === '3' ? (
                        <Box name="box" size={30} />
                      ) : item?.key === '4' ? (
                        <Box name="box-open" size={30} />
                      ) : item?.key === '5' ? (
                        <NoteBook name="mastodon" size={30} />
                      ) : item?.key === '6' ? (
                        <NoteBook name="notebook-edit" size={30} />
                      ) : item?.key === '7' ? (
                        <Document name="users" size={30} />
                      ) : item?.key === '8' ? (
                        <NoteBook name="human-male-board-poll" size={30} />
                      ) : item?.key === '9' ? (
                        <Service name="home-repair-service" size={35} />
                      ) : item?.key === '12' ? (
                        <FoodAndSnacks name="fast-food" size={35} />
                      ) : item?.key === '13' ? (
                        <FoodAndSnacks name="calculator" size={35} />
                      ) : (
                        <Image
                          style={
                            item?.key === '1'
                              ? styles.imageStyleOne
                              : item?.key === '10'
                              ? styles.imageStyleTwo
                              : item?.key === '11'
                              ? styles.socialStyle
                              : null
                          }
                          source={
                            item?.key === '1'
                              ? item?.key === '1' && item?.src
                              : item?.key === '10'
                              ? item?.key === '10' && item?.src
                              : item?.key === '11' && item?.src
                          }
                        />
                      )}
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </ScrollView>
      </Animated.View>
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
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Ok</Text>
              </TouchableOpacity>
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
    backgroundColor: '#efe9f7',
  },
  imageStyleOne: {
    width: 55,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  imageStyleTwo: {
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  socialStyle: {
    width: 50,
    height: 40,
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
    marginTop: 10,
    marginBottom: 1,
    height: 150,
    elevation: 2,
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
});
