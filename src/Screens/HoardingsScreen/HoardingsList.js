import React, {useEffect, useState} from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from '../../Api';
import {Card} from 'react-native-paper';
import IconUser from 'react-native-vector-icons/FontAwesome5';

function HoardingsList(props) {
  const [dataAccess, setDataAccess] = useState('');
  const [userRole, setUserRole] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [agencyData, setAgencyData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [searchValue, setSearchValue] = useState();

  const isFocused = useIsFocused();

  useEffect(() => {
    async function fetchData() {
      try {
        const value = await AsyncStorage.getItem('dataAccess');
        if (value !== null) {
          const dataAccess = JSON.parse(value);
          setDataAccess(dataAccess);
        }

        const userRole = await AsyncStorage.getItem('role');
        setUserRole(userRole);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
    if (isFocused) {
      setIsLoading(true);
      getAllMasterData();
    }
  }, [isFocused]);

  const getAllMasterData = () => {
    setIsLoading(true);
    Api.get('/api/v1/master/').then(res => {
      const data = res?.data?.data;
      const hoardingDealer = data.filter(
        item => item.category === 'Hoarding Dealer',
      );
      setAgencyData(hoardingDealer);
      setFilterData(hoardingDealer);
      setIsLoading(false);
    });
  };

  const searchFilterFunction = text => {
    const searchText = text.toUpperCase();
    const newData = filterData.filter(item => {
      const itemDealerName = item?.agencyName?.toUpperCase() || '';
      return itemDealerName.includes(searchText);
    });
    setAgencyData(newData);
  };

  return (
    <View style={styles.mainView}>
      {userRole === 'super_admin' ||
      dataAccess[0]?.hoardingsView ||
      dataAccess[0]?.hoardingsEdit ||
      dataAccess[0]?.hoardingsDelete ? (
        isLoading ? (
          <ActivityIndicator size={38} color={'#0D59A9'} />
        ) : (
          <View style={styles.secView}>
            <View style={styles.topSec}>
              <IconUser name="search" size={18} color={'#0D59A9'} />
              <TextInput
                placeholder="Search By Dealer Name..."
                onChangeText={values => {
                  searchFilterFunction(values);
                  setSearchValue(values);
                }}
                value={searchValue}
                style={styles.textStyle}
              />
            </View>
            <View style={styles.ContainerExplore}>
              {agencyData?.length > 0 ? (
                <FlatList
                  showsVerticalScrollIndicator={false}
                  data={agencyData}
                  keyExtractor={index => index.toString()}
                  renderItem={({item}) => {
                    return (
                      <Card style={styles.technicianCard} key={item.id}>
                        <TouchableOpacity
                          onPress={() => {
                            props.navigation.navigate('dealers_hoarding_list', {
                              state: item?.id,
                            });
                          }}
                          style={styles.technicianCardTouchable}>
                          <View style={styles.mainContent}>
                            <View style={styles.contentBottom}>
                              <Text style={styles.contentText}>
                                Dealer Name
                              </Text>
                              <Text style={styles.contentText}>
                                Phone Number
                              </Text>
                            </View>
                            <View style={{padding: 5}}>
                              <Text style={styles.colonStyle}> :</Text>
                              <Text style={styles.colonStyle}> :</Text>
                            </View>
                            <View style={styles.contentBottom}>
                              <Text style={styles.contentBottomOne}>
                                {item?.agencyName}
                              </Text>
                              <Text style={styles.contentBottomOne}>
                                {item?.phoneNum}
                              </Text>
                             
                            </View>
                          </View>
                        </TouchableOpacity>
                      </Card>
                    );
                  }}
                />
              ) : (
                <View style={styles.noContentView}>
                  <Text style={styles.noContentText}>
                    No Records to Display..!
                  </Text>
                </View>
              )}
            </View>
          </View>
        )
      ) : (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text>No Permission!</Text>
        </View>
      )}
    </View>
  );
}

export default HoardingsList;
const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#efe9f7',
  },
  secView: {
    flex: 1,
  },
  technicianCard: {
    width: '100%',
    borderRadius: 10,
    margin: 5,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 2,
    paddingLeft: 10,
  },
  technicianCardTouchable: {flex: 1, borderRadius: 10},
  contentBottom: {padding: 5, flexDirection: 'column'},
  contentBottomOne: {color: 'black', padding: 5},
  contentText: {color: 'black', fontWeight: 'bold', padding: 5},
  mainContent: {flexDirection: 'row'},
  colonStyle: {padding: 5, fontWeight: 'bold', paddingLeft: 0},
  ContainerExplore: {flex: 1, padding: 20},
  noContentText: {fontSize: 16},
  noContentView: {
    height: 500,
    width: '100%',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  topSec: {
    backgroundColor: 'white',
    width: '90%',
    height: 45,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    margin: 20,
    marginBottom: 0,
  },
  textStyle: {
    width: '90%',
    paddingLeft: 15,
  },
});
