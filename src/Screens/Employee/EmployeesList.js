import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  Image,
} from 'react-native';
import {Card} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';
import Api from '../../Api';

export default function EmployeeList({navigation}) {
  const [employeeData, setEmployeeData] = useState('');

  const isFocused = useIsFocused();

  console.log('employeeData.length', employeeData?.length);

  let arrayCard = [1, 2, 3, 4];
  arrayCard.push(arrayCard);

  const getEmployeeData = () => {
    Api.get(`api/v1/user`).then(res => {
      const EmployeeData = res?.data?.data?.data;
      setEmployeeData(EmployeeData);
    });
  };

  useEffect(() => {
    if(isFocused){
    getEmployeeData();
    }
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={styles.bottomStyle}>
          <KeyboardAvoidingView enabled>
            <View style={styles.editSectionStyle}>
              <TouchableOpacity
                onPress={() => navigation.navigate('create_employee')}
                style={styles.editButton}>
                <Text style={styles.createButtonText}>Create</Text>
              </TouchableOpacity>
            </View>
            {employeeData.length > 0
              ? employeeData.map(list => (
                  <Card style={styles.technicianCard}>
                    {console.log('list', list)}
                    <TouchableOpacity
                      style={styles.technicianCardTouchable}
                      onPress={() => navigation.navigate('edit_employee',{
                        employeeDetails:list
                      })}>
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
                            {list.experience}
                          </Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  </Card>
                ))
              : null}
          </KeyboardAvoidingView>
        </View>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  mainView: {
    flex: 1,
  },
  bottomStyle: {paddingBottom: 20},
  cardSecView: {
    backgroundColor: 'green',
    width: 140,
    borderRadius: 10,
  },
  editSectionStyle: {
    width: '70%',
    borderRadius: 10,
    padding: 19,
    paddingTop: 10,
    paddingBottom: 2,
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
});
