import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import {Card} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';
import Api from '../../Api';
import IconUser from 'react-native-vector-icons/FontAwesome5';

export default function TechnicianList({navigation}) {
  const [technicianData, setTechnicianData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const isFocused = useIsFocused();

  const getTechniciansData = () => {
    Api.get(`api/v1/technician`).then(res => {
      const data = res?.data?.data?.data;
      setTechnicianData(data);
      setIsLoading(false);
    });
  };

  const technicianSearchData = values => {
    Api.get('api/v1/technician/search', {
      params: {
        text: values,
      },
    }).then(res => {
      const data = res?.data?.searchData;
      setTechnicianData(...data);
      setIsLoading(false);
    });
  };

  useEffect(() => {
    if (isFocused) {
      getTechniciansData();
    }
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={styles.viewBottom}>
          <View style={styles.topMain}>
            <View style={styles.editSectionStyle}>
              <TouchableOpacity
                onPress={() => navigation.navigate('create_technician')}
                style={styles.editButton}>
                <Text style={styles.createButtonText}>Create</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.topSec}>
              <IconUser name="search" size={18} color={'#0D59A9'} />
              <TextInput
                placeholder="Search Technician..."
                onChangeText={values => {
                  technicianSearchData(values);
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
              contentContainerStyle={{flex: 1}}>
              {technicianData?.length > 0 ? (
                technicianData?.map(list => (
                  <Card style={styles.technicianCard}>
                    <TouchableOpacity
                      style={styles.technicianCardTouchable}
                      onPress={() => {
                        navigation.navigate('edit_technician_tab_root', {
                          techData: list,
                        });
                      }}>
                      <View style={styles.cardMain}>
                        <View style={styles.imageStyle}>
                          <Image
                            style={styles.cardImage}
                            // source={
                            //   list.imageUrl
                            //     ? {uri: list.imageUrl}
                            //     : require('../../Images/demo.png')
                            // }
                            source={require('../../Images/NoImg.png')}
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
              ) : (
                <View style={styles.noContentView}>
                  <Text style={styles.noCOntentText}>
                    Technician Yet To Be Created...!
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
    height: '100%',
    backgroundColor: '#fff',
  },
  technicianCard: {
    borderRadius: 10,
    elevation: 10,
    width: '90%',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  containerView: {height: '88%', flex: 1},
  viewBottom: {paddingBottom: 10, flex: 1},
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
    width: 172,
    height: 123,
  },
  empName: {
    flexDirection: 'row',
    width: '100%',
    alignSelf: 'flex-start',
    paddingLeft: 37,
    paddingBottom: 2,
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
    width: '100%',
    borderRadius: 5,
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
