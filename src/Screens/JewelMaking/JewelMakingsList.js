import React, {useEffect, useState} from 'react';
import {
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
import moment from 'moment';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function JewelMakingsList(props) {
  const isFocused = useIsFocused();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [role, setRole] = useState();

  const getJewelMakingData = () => {
    Api.get('api/v1/jewel/get/all').then(res => {
      const data = res?.data?.jewelMakingList;
      setData(data);
      setIsLoading(false);
    });
  };

  const getJewelMakingAachariData = async () => {
    const userId = await AsyncStorage.getItem('userId');
    Api.get(`api/v1/jewel/${userId}`).then(res => {
      const data = res?.data?.jewelMakingList;
      setData(data);
      setIsLoading(false);
    });
  };

  const getUserRole = async () => {
    const userRole = await AsyncStorage.getItem('role');
    userRole === 'aachari' ? getJewelMakingAachariData() : getJewelMakingData();
    setRole(userRole);
  };

  useEffect(() => {
    if (isFocused) {
      getUserRole();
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
        <View style={styles.mainSec}>
          {role === 'super_admin' || role === 'admin' ? (
            <View style={styles.editSectionStyle}>
              <TouchableOpacity
                onPress={() =>
                  props.navigation.navigate('jewel_status_tab_root')
                }
                style={styles.editButton}>
                <Text style={styles.createButtonText}>Create Repair</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => props.navigation.navigate('jewel_making')}
                style={styles.editButton}>
                <Text style={styles.createButtonText}>Create Jewel Making</Text>
              </TouchableOpacity>
            </View>
          ) : null}
          <ScrollView keyboardShouldPersistTaps="handled">
            {data?.length > 0 ? (
              data?.map(list => (
                <View style={{alignItems: 'center', marginTop: 10}}>
                  <Card style={styles.cardStyle}>
                    <TouchableOpacity
                      style={styles.cardBtn}
                      onPress={() =>
                        props.navigation.navigate('jewel_making_tab_root', {
                          jewelDetails: list,
                        })
                      }>
                      <View>
                        <Text style={styles.cardLeftText}>Jewellery Model</Text>
                        <Text style={styles.cardLeftText}>Name</Text>
                        <Text style={styles.cardLeftText}>Delivery Date</Text>
                        <Text style={styles.cardLeftText}>Status</Text>
                        <Text style={styles.cardLeftText}>Type</Text>
                      </View>
                      <View style={{padding: 10}}>
                        <Text style={styles.colonStyle}> :</Text>
                        <Text style={styles.colonStyle}> :</Text>
                        <Text style={styles.colonStyle}> :</Text>
                        <Text style={styles.colonStyle}> :</Text>
                        <Text style={styles.colonStyle}> :</Text>
                      </View>
                      <View style={{width: '50%'}}>
                        <Text style={styles.cardRightText} numberOfLines={1}>
                          {list?.aachariId?.name}
                        </Text>
                        <Text style={styles.cardRightText}>{list?.item}</Text>
                        <Text style={styles.cardRightText}>
                          {moment(list?.workAssignDate).format('DD MMM YYYY')}
                        </Text>
                        <Text style={styles.cardRightText}>
                          {moment(list?.deliveryDate).format('DD MMM YYYY')}
                        </Text>
                        <Text style={styles.cardRightText}>{list?.status}</Text>
                        <Text style={styles.cardRightText}>{list?.type}</Text>
                      </View>
                    </TouchableOpacity>
                  </Card>
                </View>
              ))
            ) : (
              <View style={styles.noContentView}>
                <Text style={styles.noContentText}>
                  Jewel Making Yet To Be Created...!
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
  cardStyle: {
    borderRadius: 10,
    elevation: 10,
    width: '85%',
    height: 170,
    margin: 10,
  },
  cardLeftText: {padding: 7, paddingLeft: 15, fontSize: 14, fontWeight: 'bold'},
  colonStyle: {padding: 7, fontSize: 15, fontWeight: 'bold'},
  cardRightText: {padding: 7, paddingLeft: 10, fontSize: 14},
  editSectionStyle: {
    flexDirection: 'row',
    width: '85%',
    borderRadius: 5,
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
    padding: 15,
    paddingRight: 0,
    paddingLeft: 0,
  },
  cardBtn: {
    flexDirection: 'row',
    height: '100%',
    alignItems: 'center',
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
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
  mainSec: {flex: 1},
  noContentView: {
    height: 500,
    width: '100%',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  noContentText: {fontSize: 16},
});
