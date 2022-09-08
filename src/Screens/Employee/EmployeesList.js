import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import {Card} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';
import Api from '../../Api';
import IconUser from 'react-native-vector-icons/FontAwesome5';

export default function EmployeeList({navigation}) {
  const [employeeData, setEmployeeData] = useState('');

  const isFocused = useIsFocused();

  let arrayCard = [1, 2, 3, 4];
  arrayCard.push(arrayCard);

  const getEmployeeData = () => {
    Api.get(`api/v1/user`).then(res => {
      const EmployeeData = res?.data?.data?.data;
      setEmployeeData(EmployeeData);
    });
  };

  useEffect(() => {
    if (isFocused) {
      getEmployeeData();
    }
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      <View style={styles.bottomStyle}>
        <View style={styles.topMain}>
          <View style={styles.topSec}>
            <IconUser name="search" size={18} color={'#0D59A9'} />
            <TextInput
              placeholder="Search Employee..."
              style={styles.searchStyle}
            />
          </View>
          <View style={styles.editSectionStyle}>
            <TouchableOpacity
              onPress={() => navigation.navigate('create_employee')}
              style={styles.editButton}>
              <Text style={styles.createButtonText}>Create</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.containerView}>
          <ScrollView keyboardShouldPersistTaps="handled">
            {employeeData.length > 0
              ? employeeData.map(list => (
                  <Card style={styles.technicianCard}>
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
                              source={require('../../Images/demo.png')}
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
              : null}
          </ScrollView>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  mainView: {
    height: '100%',
    backgroundColor: '#fff',
  },
  bottomStyle: {marginBottom: 10},
  cardSecView: {
    width: 140,
    borderRadius: 5,
  },
  editSectionStyle: {
    borderRadius: 5,
    marginRight: 15,
  },
  containerView: {height: '88%'},
  editButton: {
    backgroundColor: '#0D59A9',
    width: 90,
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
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
  topMain: {
    height: 80,
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  topSec: {
    backgroundColor: 'white',
    width: '55%',
    height: 40,
    marginLeft: 15,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
  },
  searchStyle: {paddingLeft: 10},
});
