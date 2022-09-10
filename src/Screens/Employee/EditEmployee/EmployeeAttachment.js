import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Image,
} from 'react-native';
import {Formik} from 'formik';
import {launchImageLibrary} from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Card} from 'react-native-paper';
import Api from '../../../Api';

export default function EmployeeAttachment(props) {
  const [imageUrl, setImageUrl] = useState();
  const [imageName, setImageName] = useState();
  const [attchtmentData, setAttachmentData] = useState([]);
  const [employeeId, setEmployeeId] = useState(
    props?.route?.params.employeeDetails?.id,
  );

  const [imageType, setImageType] = useState('');

  useEffect(() => {
    getKycDocument();
  }, []);

  const getKycDocument = async () => {
    Api.get(`api/v1/employee/attachment/${employeeId}`).then(res => {
      setAttachmentData(res.data.data);
    });
  };

  const imageUpload = async () => {
    const userId = await AsyncStorage.getItem('userId');
    let options = {
      storageOPtions: {
        path: 'images',
        mediaType: 'photo',
      },
      includeBase64: true,
    };
    launchImageLibrary(options, response => {
      if (response.didCancel) {
        null;
      } else {
        const source = response.assets[0].base64;

        setImageUrl(source);
        setImageName(response.assets[0].fileName);
        setImageType(response.assets[0].type);

        Api.post('/api/v1/employee/attachment/upload', {
          name: response.assets[0].fileName,
          image: source,
          imageType: imageType,
          userId: employeeId,
        }).then(res => {
          getKycDocument();
        });
      }
    });
  };
  //delete image
  const deleteImage = imageId => {
    Api.delete(`api/v1/employee/attachment/${imageId}`).then(res => {
      getKycDocument();
    });
  };
  return (
    <View style={styles.mainBody}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        style={{height: '90%', flex: 1, marginTop: 10}}>
        {attchtmentData.length > 0
          ? attchtmentData.map(list => (
              <>
                <View style={styles.imageCard}>
                  <Image
                    source={{uri: list.imageUrl}}
                    style={styles.imageView}
                  />
                </View>
                <View style={styles.imageNameAndRemoveButton}>
                  <Text name="image" style={styles.imageNameText}>
                    {list.name}
                  </Text>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => deleteImage(list.id)}>
                    <Text style={styles.removeButtonText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              </>
            ))
          : null}
      </ScrollView>
      <View style={styles.sectionStyle}>
        <TouchableOpacity
          style={styles.buttonStyle}
          activeOpacity={0.5}
          onPress={() => imageUpload()}>
          <Text style={styles.buttonTextStyle}>Upload Documents</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
    backgroundColor: 'white',
    height: '100%',
  },
  imageView: {
    width: '100%',
    height: '100%',
  },

  buttonStyle: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonTextStyle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  sectionStyle: {
    width: '100%',
    height: '10%',
    padding: 30,
    marginBottom: 30,
  },
  imageCard: {
    elevation: 5,
    borderRadius: 10,
    width: '85%',
    height: 200,
    alignSelf: 'center',
    marginTop: 20,
  },

  imageNameText: {
    fontWeight: '500',
    fontSize: 15,
    textAlign: 'center',
    color: '#0D59A9',
  },
  imageNameAndRemoveButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 27,
    marginRight: 28,
    marginTop: 10,
  },
  imageNameText: {
    fontWeight: '500',
    fontSize: 15,
    textAlign: 'left',
    color: '#0D59A9',
    width: '70%',
  },
  removeButton: {
    width: 100,
    backgroundColor: '#0D59A9',
    height: 35,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  removeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
});
