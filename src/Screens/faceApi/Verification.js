import React, { useState } from 'react';
import { StyleSheet, View, Text, Image, ScrollView,Modal, TouchableHighlight, TouchableOpacity,PermissionsAndroid } from 'react-native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import Api from '../../Api';

function Verification() {
  const [imageUrl, setImageUrl] = useState('');
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [launchModalOpen, setLaunchModalOpen] = useState(false);

  const captureImage = async () => {
 
    const grantedcamera = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: 'App Camera Permission',
        message: 'App needs access to your camera ',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    const grantedstorage = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      {
        title: 'App Camera Permission',
        message: 'App needs access to your camera ',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    if (
      grantedcamera === PermissionsAndroid.RESULTS.GRANTED &&
      grantedstorage === PermissionsAndroid.RESULTS.GRANTED
    ) {
      let options = {
        storageOptions: {
          path: 'images',
        },
        maxWidth: 1000,
        maxHeight: 1000,
        quality: 0.8,
        includeBase64: true,
      };
      launchCamera(options, response => {
        if (response.didCancel) {
          null;
        } else {
          const source = response.assets[0].base64;
          const imagePreview = {
            uri: 'data:image/jpeg;base64,' + response.assets[0].base64,
          };
          setImagePreview(imagePreview);
          setImageUrl(source);
          setImageType(response.assets[0].type);
        }
      });
    } else {
      console.log('Camera permission denied');
    }
};
const selectImageFromGallery = async () =>{
   
  let options = {
    storageOptions: {
      path: 'images',
    },
    maxWidth: 1000,
    maxHeight: 1000,
    quality: 0.8,
    includeBase64: true,
  };
  launchImageLibrary(options, response => {
    if (response.didCancel) {
      null;
    } else {
      const source = response.assets[0].base64;
      const imagePreview = {
        uri: 'data:image/jpeg;base64,' + response.assets[0].base64,
      };
      setImagePreview(imagePreview);
      setImageUrl(source);
      setImageType(response.assets[0].type);
    }
  });
}
  const verification = () => {
    if (imageUrl === '' || imageUrl === undefined || imageUrl === null) {
      alert("Please Capture the Image");
    } else {
      Api.post('api/v1/attendance/search/face', {
        image: imageUrl,
        imageType: imageType,
      }).then(response => {
        const status = response.status;
        if(status === 200){
          alert(response.data.message)
        }else{
          alert("User Not Found")
        }
      });
    }
  };

  return (
    <View style={styles.MainContainer}>
      <ScrollView>
        <Text style={{ fontSize: 20, color: "#000", textAlign: 'center', marginBottom: 15, marginTop: 10 }}>Verify Face</Text>

        {imageUrl !== "" && (
         <View style={styles.imageholder}>
          
         <TouchableOpacity>
                       <Image
                         source={imagePreview}
                         style={styles.uploadImageStyle}
                       />
                     </TouchableOpacity>
       </View>
        )}

        <TouchableHighlight 
        style={styles.captureButton} 
        onPress={() => {
          setLaunchModalOpen(true);
        }}>
          <Text style={styles.buttonText}>Capture Image</Text>
        </TouchableHighlight>

        <TouchableHighlight 
        style={imageUrl ? styles.verifyButton : styles.verifyButtonDisable}
        disabled={imageUrl ? false : true}
        onPress={verification}>
          <Text style={styles.buttonText}>Verify</Text>
        </TouchableHighlight>
        <Modal
        animationType="slide"
        transparent={true}
        visible={launchModalOpen}
        onRequestClose={() => setLaunchModalOpen(false)}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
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
                  captureImage();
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
                  selectImageFromGallery();
                  setLaunchModalOpen(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Gallery</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    paddingTop: 20,
  },
  buttonContainer: {
    height: 45,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    width: "80%",
    borderRadius: 30,
    marginTop: 20,
    marginLeft: 5,
  },
  captureButton: {
    backgroundColor: '#337ab7',
    height: 45,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    marginLeft: 20,
    width: '90%',
    borderRadius: 10,
    marginTop: 20,
  },
  verifyButton:{
    backgroundColor: '#337ab7',
    height: 45,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    marginLeft: 20,
    width: '90%',
    borderRadius: 10,
    marginTop: 20,
  },
  verifyButtonDisable:{
    backgroundColor: 'gray',
    height: 45,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    width: '90%',
    borderRadius: 10,
    marginLeft: 20,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  imageholder: {
    borderColor: 'grey',
    width: '100%',
    height: 250,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewImage: {
    width: "100%",
    height: "100%",
  },
  uploadImageStyle: {
    width: 280,
    height: '100%',
    borderRadius: 10,
    marginTop: 5,
  },
  centeredViewAudio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
  },
  modalViewAudio: {
    width: 300,
    backgroundColor: 'white',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
});

export default Verification;
