import {Formik} from 'formik';
import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Image,
  Modal,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import {Card, Title} from 'react-native-paper';
import Trash from 'react-native-vector-icons/FontAwesome';
import {TextInput as Input, HelperText} from 'react-native-paper';
import moment from 'moment';
import Icon from 'react-native-vector-icons/FontAwesome';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import * as yup from 'yup';
import {styles} from '../../CascadingStyleSheet/commonStyles';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';

function Master({navigation}) {
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);
  const isFocused = useIsFocused();
  const [refreshing, setRefreshing] = useState(false);
  const [loadMore, setLoadMore] = useState(false);
  const [limit, setLimit] = useState(10);
  const [searchValue, setSearchValue] = useState('');
  const [searchData, setSearchData] = useState([]);

  const getAllMasterData = () => {
    setIsLoading(true);
    Api.get('/api/v1/master/').then(res => {
      const data = res?.data?.data?.data;
      setData(data);
      setSearchData(data);
      setIsLoading(false);
      setRefreshing(false);
      setLoadMore(false);
    });
  };
  useEffect(() => {
    getAllMasterData();
  }, []);

  const getLoader = () => {
    if (!searchValue) {
      setLimit(limit + 10);
      setLoadMore(true);
      setTimeout(() => {
        setLoadMore(false);
      }, 2000);
    }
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

  const searchFilterFunction = text => {
    const newData = searchData?.filter(item => {
      const itemData = `${item.agencyName.toUpperCase()} ${item.phoneNum.toUpperCase()} ${item.typeOfServices.toUpperCase()} ${item.email.toUpperCase()} ${item.jobTitle.toUpperCase()}`;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setData(newData);
  };

  return (
    <View style={style.contentMain}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={style.mainSec}>
          <View style={styles.topMain}>
            <View style={styles.editSectionStyle}>
              <TouchableOpacity
                onPress={() => navigation.navigate('master_create')}
                style={styles.editButton}>
                <Text style={styles.createButtonText}>Create</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.topSec}>
              <IconUser name="search" size={18} color={'#0D59A9'} />
              <TextInput
                placeholder="Search Master..."
                onChangeText={values => {
                  searchFilterFunction(values);
                  setSearchValue(values);
                }}
                value={searchValue}
                style={style.textStyle}
              />
            </View>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled">
            <KeyboardAvoidingView enabled>
              <View style={styles.containerView}>
                {/* {data?.length > 0 ? (
              data.map((list, index) => (
                <View style={styles.cardContent}>
                  <Card>
                    <Text>{list?.gst}</Text>
                  </Card>
                </View>
              ))
            ) : (
              <View style={styles.noContentView}>
                <Text style={styles.noContentText}>
                  Master Yet To Be Created...!
                </Text>
              </View>
            )} */}
                {data?.length > 0 ? (
                  <FlatList
                    data={data?.slice(0, limit)}
                    keyExtractor={(item, index) => {
                      index.toString();
                    }}
                    refreshControl={
                      <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => {
                          setRefreshing(true);
                          getAllMasterData();
                        }}
                      />
                    }
                    renderItem={item => {
                      return (
                        <View style={styles.cardContent}>
                          <Card style={style.technicianCard} elevation={10}>
                            <TouchableOpacity
                              style={styles.technicianCardTouchable}
                              onPress={() => {
                                navigation.navigate('edit_master', {
                                  MasterId: item?.item,
                                });
                              }}>
                              <View style={{flexDirection: 'column'}}>
                                <View
                                  style={{flexDirection: 'row', padding: 5}}>
                                  <Text style={style.leftText}>
                                    Agency Name
                                  </Text>
                                  <Text style={{paddingRight: 13}}>:</Text>
                                  <Text numberOfLines={1}>
                                    {item?.item?.agencyName}
                                  </Text>
                                </View>
                                <View
                                  style={{flexDirection: 'row', padding: 5}}>
                                  <Text style={style.leftText}>Role</Text>
                                  <Text style={{paddingRight: 13}}>:</Text>
                                  <Text numberOfLines={1}>
                                    {item?.item?.role}
                                  </Text>
                                </View>
                                <View
                                  style={{flexDirection: 'row', padding: 5}}>
                                  <Text style={style.leftText}>
                                    Phone Number
                                  </Text>
                                  <Text style={{paddingRight: 13}}>:</Text>
                                  <Text numberOfLines={1}>
                                    {item?.item?.phoneNum}
                                  </Text>
                                </View>
                                <View
                                  style={{flexDirection: 'row', padding: 5}}>
                                  <Text style={style.leftText}>Email</Text>
                                  <Text style={{paddingRight: 13}}>:</Text>
                                  <Text numberOfLines={1}>
                                    {item?.item?.email}
                                  </Text>
                                </View>
                                {/* <View style={{flexDirection: 'row'}}>
                              <Text style={style.leftText}>Address</Text>
                              <Text numberOfLines={1}>
                                : {item?.item?.address}
                              </Text>
                            </View> */}
                                {/* <View style={{flexDirection: 'row'}}>
                              <Text style={style.leftText}>Aadhar No :</Text>
                              <Text numberOfLines={1}>
                                {item?.item?.aadharNum}
                              </Text>
                            </View> */}
                                {/* <View style={{flexDirection: 'row'}}>
                              <Text style={style.leftText}>PAN Card :</Text>
                              <Text numberOfLines={1}>
                                {item?.item?.panCard}
                              </Text>
                            </View> */}
                                {/* <View style={{flexDirection: 'row'}}>
                              <Text style={style.leftText}>TAN No :</Text>
                              <Text numberOfLines={1}>
                                {item?.item?.tancardNum}
                              </Text>
                            </View> */}
                                {/* <View style={{flexDirection: 'row'}}>
                              <Text style={style.leftText}>GST No :</Text>
                              <Text numberOfLines={1}>{item?.item?.gst}</Text>
                            </View> */}
                                {/* <View style={{flexDirection: 'row'}}>
                              <Text style={style.leftText}>Seal :</Text>
                              <Text numberOfLines={1}>{item?.item?.seal}</Text>
                            </View> */}
                                {/* <View style={{flexDirection: 'row'}}>
                              <Text style={style.leftText}>Job Title :</Text>
                              <Text numberOfLines={1}>
                                {item?.item?.jobTitle}
                              </Text>
                            </View> */}
                                <View
                                  style={{flexDirection: 'row', padding: 5}}>
                                  <Text style={style.leftText}>
                                    Type Of Services
                                  </Text>
                                  <Text style={{paddingRight: 13}}>:</Text>
                                  <Text numberOfLines={1}>
                                    {item?.item?.typeOfServices}
                                  </Text>
                                </View>
                                {/* <View style={{flexDirection: 'row'}}>
                              <Text style={style.leftText}>Remarks :</Text>
                              <Text numberOfLines={1}>
                                {item?.item?.remarks}
                              </Text>
                            </View> */}
                              </View>

                              {/* <View>
                            <Text style={styles.cardLeftText}>Agency Name</Text>
                            <Text style={styles.cardLeftText}>Role</Text>
                            {console.log('item', item)}
                            <Text style={styles.cardLeftText}>
                              Phone Number
                            </Text>
                            <Text style={styles.cardLeftText}>
                              Alter Native Phone Number
                            </Text>
                            <Text style={styles.cardLeftText}>Email</Text>
                            <Text style={styles.cardLeftText}>Address</Text>
                            <Text style={styles.cardLeftText}>Aadhar No</Text>
                            <Text style={styles.cardLeftText}>PAN Card</Text>
                            <Text style={styles.cardLeftText}>TAN No</Text>
                            <Text style={styles.cardLeftText}>GST No</Text>
                            <Text style={styles.cardLeftText}>Seal</Text>
                            <Text style={styles.cardLeftText}>Job Title</Text>
                            <Text style={styles.cardLeftText}>
                              Type Of Services
                            </Text>
                            <Text style={styles.cardLeftText}>Remarks</Text>
                          </View>
                          <View style={{padding: 10}}>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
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
                              {item?.item?.agencyName}
                            </Text>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.item?.role}
                            </Text>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.phoneNum}
                            </Text>
                            <Text style={styles.cardRightText}>
                              {item?.alterNativePhoneNum}
                            </Text>
                            <Text style={styles.cardRightText}>
                              {item?.email}
                            </Text>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.address}
                            </Text>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.aadharNum}
                            </Text>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.panCard}
                            </Text>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.tancardNum}
                            </Text>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.gst}
                            </Text>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.seal}
                            </Text>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.jobTitle}
                            </Text>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.typeOfServices}
                            </Text>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.remarks}
                            </Text>
                          </View> */}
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
                      Master Yet To Be Created...!
                    </Text>
                  </View>
                )}
              </View>
            </KeyboardAvoidingView>
          </ScrollView>

          <Modal
            animationType="slide"
            transparent={true}
            visible={launchModalOpen}
            onRequestClose={() => setLaunchModalOpen(false)}>
            <View style={styles.imageModalView}>
              <View style={styles.imgModalView}>
                <View style={{alignItems: 'center'}}>
                  <TouchableOpacity
                    style={{
                      width: 80,
                      height: 40,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'gray',
                      borderRadius: 10,
                      margin: 10,
                    }}
                    onPress={() => {
                      openCamera();
                      setLaunchModalOpen(false);
                    }}>
                    <Text style={{color: '#fff', fontWeight: 'bold'}}>
                      Camera
                    </Text>
                  </TouchableOpacity>
                  <Text style={{fontWeight: 'bold'}}>OR</Text>
                  <TouchableOpacity
                    style={{
                      width: 80,
                      height: 40,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: '#0D59A9',
                      borderRadius: 10,
                      margin: 10,
                    }}
                    onPress={() => {
                      openGallery();
                      setLaunchModalOpen(false);
                    }}>
                    <Text style={{color: '#fff', fontWeight: 'bold'}}>
                      Gallery
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        </View>
      )}
    </View>
  );
}

export default Master;

const style = StyleSheet.create({
  createButton: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  mainSec: {
    // padding: 20,
    paddingBottom: 0,
    paddingTop: 15,
    flex: 1,
  },
  contentMain: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  technicianCard: {
    width: '90%',
    height: 'auto',
    borderRadius: 10,
    margin: 8,
    // marginLeft: 10,
    // marginRight: 10,
    padding: 14,
  },
  SectionStyle: {
    width: '100%',
    paddingTop: 3,
  },
  labels: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
    marginTop: 10,
  },
  cardBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardLeftText: {
    padding: 7,
    paddingLeft: 15,
    fontSize: 14,
    fontWeight: 'bold',
    paddingTop: 0,
  },
  colonStyle: {padding: 7, fontSize: 15, fontWeight: 'bold', paddingTop: 0},
  cardRightText: {padding: 7.8, paddingLeft: 10, fontSize: 14, paddingTop: 0},
  leftText: {
    fontWeight: 'bold',
    width: '46%',
  },
  textStyle: {
    width: '90%',
    paddingLeft: 15,
    backgroundColor: '#fff',
  },
  topSec: {
    backgroundColor: '#f4f4f4',
    width: '100%',
    height: 45,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    margin: 15,
  },
});
