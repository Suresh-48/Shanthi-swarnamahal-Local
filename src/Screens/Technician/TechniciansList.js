import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  ImageBackground,
  ScrollView,
  KeyboardAvoidingView,
} from 'react-native';
import {Card} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';
import Api from '../../Api';

export default function TechnicianList({navigation}) {
  const [technicianData, setTechnicianData] = useState([]);

  const isFocused = useIsFocused();

  const getTechniciansData = () => {
    Api.get(`api/v1/technician`).then(res => {
      const data = res?.data?.data?.data;
      setTechnicianData(data);
    });
  };

  useEffect(() => {
    if (isFocused) {
      getTechniciansData();
    }
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={styles.viewBottom}>
          <KeyboardAvoidingView enabled>
            <View style={styles.editSectionStyle}>
              <TouchableOpacity
                onPress={() => navigation.navigate('create_technician')}
                style={styles.editButton}>
                <Text style={styles.createButtonText}>Create</Text>
              </TouchableOpacity>
            </View>
            {technicianData?.length > 0
              ? technicianData?.map(list => (
                  <Card style={styles.technicianCard}>
                    <TouchableOpacity
                      style={styles.technicianCardTouchable}
                      onPress={() =>
                        navigation.navigate('edit_technician', {
                          techData: list,
                        })
                      }>
                      <View style={styles.cardMain}>
                        <View style={styles.imageStyle}>
                          <Image
                            style={styles.cardImage}
                            source={require('../../Images/demo.png')}
                          />
                        </View>
                        <View style={styles.cardRight}>
                          <Text
                            style={styles.technicianDetails}
                            numberOfLines={1}>
                            {list?.name}
                          </Text>
                          <Text
                            style={styles.technicianDetails}
                            numberOfLines={1}>
                            {list?.typeOfService}
                          </Text>
                          <Text
                            style={styles.technicianDetails}
                            numberOfLines={1}>
                            {list?.phone}
                          </Text>
                          <Text
                            style={styles.technicianDetails}
                            numberOfLines={1}>
                            {list?.remarks}
                          </Text>
                        </View>
                      </View>
                      <View style={styles.empName}>
                        <Text style={styles.empText}>Employee Name : </Text>
                        <Text style={styles.empNameText}>Balachandran</Text>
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
  mainView: {flex: 1},
  technicianCard: {
    borderRadius: 10,
    elevation: 10,
    width: '90%',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  viewBottom: {paddingBottom: 20},
  technicianCardTouchable: {
    height: 150,
    borderRadius: 10,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardMain: {
    flexDirection: 'row',
  },
  cardImage: {
    height: 120,
    width: 155,
    borderRadius: 5,
    backgroundColor: 'green',
  },
  cardRight: {
    paddingLeft: 20,
    width: '50%',
    overflow: 'hidden',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  technicianDetails: {
    width: '100%',
    fontSize: 15,
    color: 'black',
    padding: 4,
    paddingLeft: 0,
  },
  imageStyle: {
    width: 168,
    height: 123,
  },
  empName: {
    flexDirection: 'row',
    width: '100%',
    alignSelf: 'flex-start',
    paddingLeft: 37,
  },
  empText: {
    fontWeight: 'bold',
    fontSize: 15,
    color: 'black',
  },
  empNameText: {
    fontSize: 15,
    paddingLeft: 31,
    color: 'black',
  },
  editSectionStyle: {
    width: '70%',
    borderRadius: 10,
    padding: 19,
    paddingBottom: 2,
    paddingTop: 10,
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
});
