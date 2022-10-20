import React, {useEffect, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  FlatList,
  RefreshControl,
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
  const [refreshing, setRefreshing] = useState(false);
  const [loadMore, setLoadMore] = useState(false);
  const [limit, setLimit] = useState(10);

  const getJewelMakingData = () => {
    Api.get('api/v1/jewel/get/all').then(res => {
      const data = res?.data?.jewelMakingList;
      setData(data);
      setIsLoading(false);
      setRefreshing(false);
      setLoadMore(false);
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

  //load more
  const renderLoader = () => {
    return (
      <View style={{alignItems: 'center', marginVertical: 15}}>
        {data?.length < 10
          ? null
          : loadMore === true && (
              <ActivityIndicator size={38} color={'#0D59A9'} />
            )}
      </View>
    );
  };

  const getLoader = () => {
    setLimit(limit + 10);
    setLoadMore(true);
    setTimeout(() => {
      setLoadMore(false);
    }, 2000);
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
          <View style={styles.containerView}>
            {data?.length > 0 ? (
              <FlatList
                data={data.slice(0, limit)}
                keyExtractor={(item, index) => {
                  index.toString();
                }}
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={() => {
                      setRefreshing(true);
                      getUserRole();
                    }}
                  />
                }
                renderItem={item => {
                  return (
                    <View style={styles.cardContent}>
                      <Card style={styles.cardStyle}>
                        <TouchableOpacity
                          style={styles.cardBtn}
                          onPress={() =>
                            props.navigation.navigate('jewel_making_tab_root', {
                              jewelDetails: item?.item,
                            })
                          }>
                          <View>
                            <Text style={styles.cardLeftText}>Name</Text>
                            <Text style={styles.cardLeftText}>Item</Text>
                            <Text style={styles.cardLeftText}>
                              Work Assign Date
                            </Text>
                            <Text style={styles.cardLeftText}>
                              Delivery Date
                            </Text>
                            <Text style={styles.cardLeftText}>Status</Text>
                            <Text style={styles.cardLeftText}>Type</Text>
                          </View>
                          <View style={{padding: 10}}>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                          </View>
                          <View style={{width: '50%'}}>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.item?.aachariId?.name}
                            </Text>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.item?.item}
                            </Text>
                            <Text style={styles.cardRightText}>
                              {moment(item?.item?.workAssignDate).format(
                                'DD MMM YYYY',
                              )}
                            </Text>
                            <Text style={styles.cardRightText}>
                              {moment(item?.item?.deliveryDate).format(
                                'DD MMM YYYY',
                              )}
                            </Text>
                            <Text style={styles.cardRightText}>
                              {item?.item?.status}
                            </Text>
                            <Text style={styles.cardRightText}>
                              {item?.item?.type}
                            </Text>
                          </View>
                        </TouchableOpacity>
                      </Card>
                    </View>
                  );
                }}
                ListFooterComponent={renderLoader}
                onEndReached={getLoader}
                onEndReachedThreshold={0.5}
              />
            ) : (
              <View style={styles.noContentView}>
                <Text style={styles.noContentText}>
                  Jewel Making Yet To Be Created...!
                </Text>
              </View>
            )}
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
  containerView: {height: '88%', flex: 1},
  cardStyle: {
    borderRadius: 10,
    elevation: 10,
    width: '90%',
    height: 210,
    margin: 5,
    marginLeft: 0,
    marginRight: 0,
  },
  cardContent: {
    width: '100%',
    alignItems: 'center',
  },
  cardLeftText: {padding: 7, paddingLeft: 15, fontSize: 14, fontWeight: 'bold'},
  colonStyle: {padding: 7, fontSize: 15, fontWeight: 'bold'},
  cardRightText: {padding: 7, paddingLeft: 10, fontSize: 14},
  editSectionStyle: {
    flexDirection: 'row',
    width: '90%',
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
