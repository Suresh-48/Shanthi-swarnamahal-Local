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
import {EMPLOYEE, AACHARI} from '../../Constants/role';

export default function AachariList({navigation}) {
  const [aachariData, setAachariData] = useState([]);
  const [aachariSearchData, setAachariSearchData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const isFocused = useIsFocused();

  const role = AACHARI;

  const getAachariData = values => {
    Api.get(`api/v1/user/employee/list`, {
      params: {
        role: role,
      },
    }).then(res => {
      const aachariData = res?.data?.userData;
      setAachariData(aachariData);
      setAachariSearchData(aachariData);
      setIsLoading(false);
    });
  };

  const searchFilterFunction = text => {
    const newData = aachariSearchData.filter(item => {
      const itemData = `${item.name.toUpperCase()} ${item.phone.toUpperCase()} ${item.department.toUpperCase()} ${item.jobTitle.toUpperCase()}`;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setAachariData(newData);
  };

  useEffect(() => {
    if (isFocused) {
      getAachariData();
    }
    return () => {
      setIsLoading(true);
    };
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
                  navigation.navigate('create_aachari', {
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
                placeholder="Search Aachari..."
                onChangeText={values => {
                  searchFilterFunction(values);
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
              contentContainerStyle={{padding: 20, paddingTop: 5}}>
              {aachariData?.length > 0 ? (
                aachariData?.map(list => (
                  <Card style={styles.technicianCard} elevation={10}>
                    <TouchableOpacity
                      style={styles.technicianCardTouchable}
                      onPress={() => {
                        navigation.navigate('aachari_tab_root', {
                          aachariDetails: list,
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
                            {list.email}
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
                    Aachari Yet To Be Created...!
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
  bottomStyle: {flex: 1},
  imageStyle: {
    width: '40%',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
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
