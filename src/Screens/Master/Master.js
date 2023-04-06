import {Formik} from 'formik';
import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Image,
  Modal,
  Card,
  ActivityIndicator,
} from 'react-native';
import Trash from 'react-native-vector-icons/FontAwesome';
import {TextInput as Input, HelperText} from 'react-native-paper';
import moment from 'moment';
import Icon from 'react-native-vector-icons/FontAwesome';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import * as yup from 'yup';
import {styles} from '../../CascadingStyleSheet/commonStyles';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';

function Master() {
  const [imageUrl, setImageUrl] = useState();
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);
  const [view, setView] = useState(false);
  const isFocused = useIsFocused();

  const getAllMasterData = () => {
    console.log('second');
    Api.get('/api/v1/master/').then(res => {
      const data = res?.data?.data?.data;
      setData(data);
      console.log('res get', res?.data?.data?.data);
    });
  };
  useEffect(() => {
    getAllMasterData();
    console.log('first');
  }, []);

  return (
    <View>
      <ScrollView keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView enabled>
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
                placeholder="Search Employee..."
                onChangeText={values => {
                  // searchFilterFunction(values);
                  // setSearchValue(values);
                }}
                // value={searchValue}
                // style={styles.textStyle}
              />
            </View>
          </View>

          {data?.map(list => (
            <Card style={style.technicianCard} elevation={10}>
              {console.log('list', list)}
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'flex-end',
                  paddingRight: 10,
                  paddingTop: 10,
                }}>
                <TouchableOpacity
                  onPress={e => {
                    // setOpenDeleteModal(true);
                    // setPaymentId(list?.id);
                  }}>
                  <Trash name="trash" color={'#D22B2B'} size={20} />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={style.cardBtn}
                onPress={e => {
                  // navigation.navigate('edit_online_payment', {
                  //   paymentDetails: list,
                  // });
                }}>
                
              </TouchableOpacity>
            </Card>
          ))}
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
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Camera</Text>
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
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Gallery</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
});
