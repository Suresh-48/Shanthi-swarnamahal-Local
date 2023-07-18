import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  TouchableHighlight,
  PermissionsAndroid,
  Modal,
} from 'react-native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {Dropdown} from 'react-native-element-dropdown';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';

const Registration = () => {
  const [username, setUsername] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [errUser, setErrUser] = useState(false);
  const [user, setUser] = useState('');
  const [data, setData] = useState([]);
  const isFocused = useIsFocused();
  const [launchModalOpen, setLaunchModalOpen] = useState(false);

  const userDetails = data?.map(item => ({
    label: item?.name,
    value: item?.name,
    item: item,
  }));
  const getUserEmployee = values => {
    Api.get(`api/v1/user/employee/list`).then(res => {
      const employeeData = res?.data?.userData;
      setData(employeeData);
    });
  };
  useEffect(() => {
    if (isFocused) {
      getUserEmployee();
    }
  }, [isFocused]);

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

  const submitButtonHandler = () => {
    if (username === '' || username === undefined || username === null) {
      alert('Please Select Employee');
    } else if (imageUrl === '' || imageUrl === undefined || imageUrl === null) {
      alert('Please Capture the Image');
    } else {
      Api.post('api/v1/attendance/create/face', {
        image: imageUrl,
        imageType: imageType,
        name: username,
        empData: user,
      }).then(response => {
      if(response.status === 200){
        alert(response.data.message);
      }else{
        alert(response.data.message);
      }
      });
    }
  };

  return (
    <View style={styles.MainContainer}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View>
          <Text
            style={{
              fontSize: 20,
              color: '#000',
              textAlign: 'center',
              marginBottom: 25,
            }}>
            Employee Register Face
          </Text>
          <View style={styles.userView}>
            <Text style={styles.label}>Select Users</Text>
            <Dropdown
              style={styles.button1}
              dropdownPosition="vertical"
              placeholderStyle={styles.placeholderStyle1}
              selectedTextStyle={styles.selectedTextStyle1}
              itemTextStyle={styles.styleText}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle1}
              data={userDetails ? userDetails : null}
              search
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder="Select User"
              searchPlaceholder="Search..."
              value={user?.name}
              onChange={e => {
                setUser(e?.item);
                setUsername(e.item.name);
                setErrUser(e?.item ? false : true);
              }}
            />
          </View>
          <Text style={{color: 'red', paddingLeft: 20}}>
            {errUser ? 'Select User' : ''}
          </Text>

          {imageUrl !== '' && (
            <View style={styles.imageholder}>
              <TouchableOpacity>
                <Image source={imagePreview} style={styles.uploadImageStyle} />
              </TouchableOpacity>
            </View>
          )}

          <TouchableHighlight
            style={styles.captureButton}
            onPress={() => {
              setLaunchModalOpen(true);
            }}>
            <Text style={styles.buttonText}>Image Upload</Text>
          </TouchableHighlight>

          <TouchableHighlight
            style={user && imageUrl ? styles.submitButton : styles.diableSubmitButton}
            disabled={user && imageUrl ? false : true}
            onPress={submitButtonHandler}>
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableHighlight>
        </View>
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
};

const styles = StyleSheet.create({
  TextInputStyleClass: {
    textAlign: 'center',
    marginBottom: 7,
    height: 40,
    borderWidth: 1,
    margin: 10,
    borderColor: '#D0D0D0',
    borderRadius: 5,
  },
  MainContainer: {
    flex: 1,
    paddingTop: 20,
  },
  captureButton: {
    backgroundColor: '#337ab7',
    height: 45,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    width: '90%',
    borderRadius: 10,
    marginLeft: 20,
    marginTop: 20,
  
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  submitButton: {
    backgroundColor: '#337ab7',
    height: 45,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    width: '90%',
    borderRadius: 10,
    marginLeft: 20,
  },
  diableSubmitButton: {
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
  uploadImageStyle: {
    width: 280,
    height: '100%',
    borderRadius: 10,
    marginTop: 5,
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
    width: '100%',
    height: '100%',
  },
  userView: {
    width: '100%',
    alignItems: 'center',
    paddingTop: 20,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
    width: '100%',
  },
  button1: {
    height: 45,
    borderRadius: 5,
    paddingLeft: 10,
    color: 'black',
    borderWidth: 1,
    borderColor: 'gray',
    fontSize: 1,
    width: '90%',
  },
  placeholderStyle1: {
    fontSize: 14,
    color: '#A6A6A6',
  },
  selectedTextStyle1: {
    fontSize: 16,
    color: 'black',
  },
  styleText: {fontSize: 16},
  inputSearchStyle: {
    height: 45,
    fontSize: 16,
  },
  iconStyle1: {
    width: 20,
    height: 20,
    marginRight: 15,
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

export default Registration;
