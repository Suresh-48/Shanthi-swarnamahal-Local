import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
  ActivityIndicator,
  FlatList,
  RefreshControl,
} from 'react-native';
import {Card} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';
import Api from '../../Api';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import {EMPLOYEE} from '../../Constants/role';

export default function EmployeeList({navigation}) {
  const [employeeData, setEmployeeData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadMore, setLoadMore] = useState(false);
  const [limit, setLimit] = useState(10);
  const [skip, setSkip] = useState(0);

  console.log('employeeData', employeeData.length)

  const isFocused = useIsFocused();

  const role = EMPLOYEE;

  const getEmployeeData = values => {
    console.log('first api ');
    Api.get(`api/v1/user/employee/list`).then(res => {
      const employeeData = res?.data?.userData;
      console.log('res.data', res.data.userData)
      setEmployeeData(res.data.userData);
      setIsLoading(false);
      setRefreshing(false);
    });
  };

  //load more
  const renderLoader = () => {
    return (
      <View style={{alignItems: 'center', marginVertical: 15}}>
        {employeeData?.length < 10
          ? null
          : loadMore === true && (
              <ActivityIndicator
                color="#3489eb"
                size={'large'}
                style={{padding: '5%'}}
              />
            )}
      </View>
    );
  };

  const getLoader = () => {
    setLimit(limit + 10);
    setLoadMore(true);
    Api.get(`api/v1/user/employee/list`, {
      params: {
        skip: skip,
        role: role,
        text: searchValue,
        limit: limit,
      },
    }).then(res => {
      const employeeData = res?.data?.userData;
      setEmployeeData(...employeeData);
      setLoadMore(false);
    });
  };

  useEffect(() => {
    // if (isFocused) {
    //   getEmployeeData();
    // }
    getEmployeeData();
    // return () => {
    //   setIsLoading(true);
    // };
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={styles.bottomStyle}>
          <View style={styles.topMain}>
            <View style={styles.editSectionStyle}>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('create_employee', {
                    role: role,
                  })
                }
                style={styles.editButton}>
                <Text style={styles.createButtonText}>Create</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.topSec}>
              <IconUser name="search" size={18} color={'#0D59A9'} />
              <TextInput
                placeholder="Search Employee..."
                onChangeText={values => {
                  console.log('values', values)
                  getEmployeeData(values);
                  setSearchValue(values);
                }}
                value={searchValue}
                style={styles.textStyle}
              />
            </View>
          </View>

          <View style={styles.containerView}>
            <FlatList
              data={employeeData}
              keyExtractor={(item, index) => {
                index.toString();
              }}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={() => {
                    setRefreshing(true);
                    getEmployeeData();
                  }}
                />
              }
              renderItem={item => {
                return (
                  <Card style={styles.technicianCard} elevation={10} one>
                    <TouchableOpacity
                      style={styles.technicianCardTouchable}
                      onPress={() => {
                        navigation.navigate('edit_employee_tab_root', {
                          employeeDetails: item?.item,
                        });
                      }}>
                      <View style={styles.imageStyle}>
                        <Image
                          style={styles.cardImage}
                          source={
                            item?.item?.imageUrl
                              ? {uri: item?.item?.imageUrl}
                              : require('../../Images/NoImg.png')
                          }
                        />
                      </View>
                      <View style={styles.cardRight}>
                        <Text
                          style={styles.technicianDetails}
                          numberOfLines={1}>
                          {item?.item?.name}
                        </Text>
                        <Text
                          style={styles.technicianDetails}
                          numberOfLines={1}>
                          {item?.item?.phone}
                        </Text>
                        <Text
                          style={styles.technicianDetails}
                          numberOfLines={1}>
                          {item?.item?.department}
                        </Text>
                        <Text
                          style={styles.technicianDetails}
                          numberOfLines={1}>
                          {item?.item?.jobTitle}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  </Card>
                );
              }}
              // ListFooterComponent={renderLoader}
              // onEndReached={getLoader}
              // onEndReachedThreshold={0}
            />
            {/* <ScrollView
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{padding: 20, paddingTop: 5}}>
              {employeeData?.length > 0 ? (
                employeeData?.map(list => (
                  <Card style={styles.technicianCard} elevation={10} one>
                    <TouchableOpacity
                      style={styles.technicianCardTouchable}
                      onPress={() => {
                        navigation.navigate('edit_employee_tab_root', {
                          employeeDetails: list,
                        });
                      }}>
                          <View style={styles.imageStyle}>
                            <Image
                              style={styles.cardImage}
                              source={
                                list.imageUrl
                                  ? {uri: list.imageUrl}
                                  : require('../../Images/NoImg.png')
                              }
                            />
                          </View>
                        <View style={styles.cardRight}>
                          <Text
                            style={styles.technicianDetails}
                            numberOfLines={1}>
                            {list.name}
                          </Text>
                          <Text
                            style={styles.technicianDetails}
                            numberOfLines={1}>
                            {list.phone}
                          </Text>
                          <Text
                            style={styles.technicianDetails}
                            numberOfLines={1}>
                            {list.department}
                          </Text>
                          <Text
                            style={styles.technicianDetails}
                            numberOfLines={1}>
                            {list.jobTitle}
                          </Text>
                        </View>
                    </TouchableOpacity>
                  </Card>
                ))
              ) : (
                <View style={styles.noContentView}>
                  <Text style={styles.noCOntentText}>
                    Employees Yet To Be Created...!
                  </Text>
                </View>
              )}
            </ScrollView> */}
          </View>
        </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  bottomStyle: {flex: 1},
  editSectionStyle: {
    width: '100%',
    borderRadius: 5,
  },
  containerView: {height: '88%', flex: 1},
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
    fontSize: 18,
  },
  technicianCard: {
    width: '100%',
    height: 130,
    borderRadius: 10,
    margin: 5,
    marginLeft: 0,
    marginRight: 0,
  },
  technicianCardTouchable: {flex: 1, flexDirection: 'row', borderRadius: 10},
  cardImage: {
    width: '97%',
    height: '97%',
    borderRadius: 10,
  },
  cardRight: {
    paddingLeft: 25,
    width: '60%',
    overflow: 'hidden',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  technicianDetails: {
    paddingTop: 0,
    paddingBottom: 10,
    width: '100%',
    fontSize: 15,
    color: 'black',
  },
  imageStyle: {
    width: '40%',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  empName: {
    flexDirection: 'row',
    width: '100%',
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    paddingLeft: 30,
  },
  empText: {
    fontWeight: 'bold',
    fontSize: 15,
    color: 'black',
  },
  empNameText: {
    fontSize: 15,
    paddingLeft: 9,
  },
  textStyle: {
    width: '90%',
    paddingLeft: 15,
  },
  topMain: {
    padding: 20,
    paddingTop: 15,
    height: 120,
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
  },
  topSec: {
    backgroundColor: 'white',
    width: '100%',
    height: 40,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    margin: 15,
  },
  noCOntentText: {fontSize: 16},
  noContentView: {
    height: 500,
    width: '100%',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
});
