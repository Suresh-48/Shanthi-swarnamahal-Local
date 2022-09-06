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
import Api from '../../Api';

export default function TechnicianAttachment(props) {
  const [imageUrl, setImageUrl] = useState();
  const [imageName, setImageName] = useState();
  const [attchtmentData, setAttachmentData] = useState([]);
  const [technicianId, setTechnicianId] = useState(
    props?.route?.params?.techData?.id,
  );

  useEffect(() => {
    getKycDocument();
  }, []);

  const getKycDocument = async () => {
    Api.get(`api/v1/technician/attachment/${technicianId}`).then(res => {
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
        const source = {
          uri: 'data:image/jpeg;base64,' + response.assets[0].base64,
        };
        setImageUrl(source);
        setImageName(response.assets[0].fileName);
      }
    });

    Api.post('/api/v1/technician/attachment/upload', {
      name: imageName,
      image: imageUrl,
      userId: technicianId,
    }).then(res => {
      getKycDocument();
    });
  };
  return (
    <View style={styles.mainBody}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        style={{height: '80%', flex: 1, marginTop: 10}}>
        {attchtmentData.length > 0
          ? attchtmentData.map(list => (
              <>
                <View style={styles.imageCard}>
                  <Image
                    source={{uri: list.imageUrl}}
                    style={styles.imageView}
                  />
                </View>
                <Text name="image" style={styles.imageNameText}>
                  {list.name}
                </Text>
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
    height: '20%',
    padding: 30,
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
});
