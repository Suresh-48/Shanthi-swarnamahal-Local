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
} from 'react-native';
import {Card} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';
import Api from '../../Api';
import IconUser from 'react-native-vector-icons/FontAwesome5';

export default function EmployeeList({navigation}) {
  const [employeeData, setEmployeeData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const isFocused = useIsFocused();

  const getEmployeeData = () => {
    Api.get(`api/v1/user/employee/list`, {
      params: {
        role: 'employee',
      },
    }).then(res => {
      const EmployeeData = res?.data?.userData;
      setEmployeeData(EmployeeData);
      setIsLoading(false);
    });
  };

  const userSearchData = values => {
    Api.get('api/v1/user/search', {
      params: {
        text: values,
        role: 'employee',
      },
    }).then(res => {
      const EmployeeData = res?.data?.searchData;
      setEmployeeData(...EmployeeData);
    });
  };

  useEffect(() => {
    if (isFocused) {
      getEmployeeData();
    }
    return ()=>{
      setIsLoading(true);
    }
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
                onPress={() => navigation.navigate('create_employee')}
                style={styles.editButton}>
                <Text style={styles.createButtonText}>Create</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.topSec}>
              <IconUser name="search" size={18} color={'#0D59A9'} />
              <TextInput
                placeholder="Search Employee..."
                onChangeText={values => {
                  userSearchData(values);
                  setSearchValue(values);
                }}
                value={searchValue}
                style={styles.textStyle}
              />
            </View>
          </View>

          <View style={styles.containerView}>
            <ScrollView
              keyboardShouldPersistTaps="handled"
              >
              {employeeData?.length > 0 ? (
                employeeData?.map(list => (
                  <Card style={styles.technicianCard}>
                    {console.log('list', list)}
                    <TouchableOpacity
                      style={styles.technicianCardTouchable}
                      onPress={() => {
                        navigation.navigate('edit_employee_tab_root', {
                          employeeDetails: list,
                        });
                      }}>
                      <View style={styles.cardMain}>
                        <View style={styles.cardSecView}>
                          <View style={styles.imageStyle}>
                            <Image
                              style={styles.cardImage}
                              // source={
                              //   list.imageUrl
                              //     ? {uri: list.imageUrl}
                              //     : require('../../Images/demo.png')
                              // }
                              // source={{uri:list?.imageUrl}}

                            />
                          </View>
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
            </ScrollView>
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
  bottomStyle: {marginBottom: 5, flex: 1},
  cardSecView: {
    width: 140,
    borderRadius: 5,
  },
  editSectionStyle: {
    width: '100%',
    borderRadius: 5,
  },
  containerView: { flex: 1},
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
    borderRadius: 10,
    elevation: 10,
    width: '90%',
    height: 130,
    alignSelf: 'center',
    marginTop: 10,
  },
  technicianCardTouchable: {
    height: 130,
    borderRadius: 10,
    width: '90%',
  },
  cardMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 3,
  },
  cardImage: {
    height: '100%',
    width: '100%',
    borderRadius: 10,
  },
  cardRight: {
    paddingLeft: 15,
    width: '50%',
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
    width: '100%',
    height: '100%',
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
    flex: 1,
    width: '100%',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
});
