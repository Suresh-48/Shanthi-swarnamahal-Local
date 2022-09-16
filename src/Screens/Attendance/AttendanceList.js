import moment from 'moment';
import React, {useEffect, useState} from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import {Card} from 'react-native-paper';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';

export default function AttendanceList({navigation}) {
  const [attendanceData, setAttendanceData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const isFocused = useIsFocused();

  const getUserAttendance = () => {
    Api.get('api/v1/attendance/list').then(res => {
      const data = res?.data?.userData;
      setAttendanceData(data);
      setIsLoading(false);
    });
  };

  useEffect(() => {
    if (isFocused) {
      getUserAttendance();
      return () => {
        setIsLoading(true);
      };
    }
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={styles.mainViewTwo}>
          <View style={styles.editSectionStyle}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => navigation.navigate('create_attendance')}>
              <Text style={styles.createButtonText}>+ Add Attendance</Text>
            </TouchableOpacity>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled">
            {attendanceData?.length > 0 ? (
              attendanceData?.map(list => (
                <Card style={styles.technicianCard}>
                  <TouchableOpacity
                    style={styles.technicianCardTouchable}
                    onPress={() =>
                      navigation.navigate('edit_attendance', {
                        attendanceDetails: list,
                      })
                    }>
                    <View style={styles.mainContent}>
                      <View>
                        <Image
                          source={
                            list?.userId?.imageUrl
                              ? {uri: list?.userId?.imageUrl}
                              : require('../../Images/NoImg.png')
                          }
                          style={styles.imageRound}
                        />
                      </View>
                      <View style={styles.contentSection}>
                        <Text style={styles.contentALign}>
                          {list?.userId?.name}
                        </Text>
                        <Text style={styles.contentALign}>
                          {moment(list.date).format('DD MMM YYYY')}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.contentBottom}>
                      <Text style={styles.contentText}>Time : </Text>
                      <Text style={styles.contentBottomOne}>
                        {moment(list.loginTime).format('hh:mm A')} -{' '}
                        {moment(list.logoutTime).format('hh:mm A')}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </Card>
              ))
            ) : (
              <View style={styles.noContentView}>
                <Text style={styles.noCOntentText}>
                  Attendance Yet To Be Created...!
                </Text>
              </View>
            )}
          </ScrollView>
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
  technicianCard: {
    borderRadius: 10,
    elevation: 10,
    width: '80%',
    alignSelf: 'center',
    marginTop: 10,
    height: 160,
  },
  technicianCardTouchable: {
    borderRadius: 10,
    padding: 20,
  },
  mainViewTwo: {flex: 1, marginBottom: 10},
  editSectionStyle: {
    width: '70%',
    borderRadius: 10,
    padding: 40,
    paddingTop: 10,
    paddingBottom: 10,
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
    paddingLeft: 30,
  },
  contentALign: {color: 'black', padding: 5},
  noCOntentText: {fontSize: 16},
  contentBottom: {padding: 10, flexDirection: 'row'},
  contentBottomOne: {color: 'black', paddingLeft: 10},
  contentText: {color: 'black', fontWeight: 'bold'},
  mainContent: {flexDirection: 'row'},
  imageRound: {height: 100, width: 100, borderRadius: 100},
});
