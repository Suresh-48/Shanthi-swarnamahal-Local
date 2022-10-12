import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
} from 'react-native';
import {Formik} from 'formik';
import * as yup from 'yup';
import Icon from 'react-native-vector-icons/FontAwesome';
import {launchImageLibrary} from 'react-native-image-picker';
import {HelperText} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from '../../Api';

export default function EditInwardProduct(props) {
  const [productId, setProductId] = useState(props.route.params.product._id);
  const [productName, setProductName] = useState(
    props.route.params.product.productName,
  );
  
  const [imageUrl, setImageUrl] = useState(props.route.params.product.imageUrl);
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');

  const productInwardEditSchema = yup.object().shape({
    productName: yup.string().required('Product Name Is Required'),
    image: imageUrl ? null : yup.string().required('Image is required'),
  });

  const imageUpload = () => {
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
        const imagePreview = {
          uri: 'data:image/jpeg;base64,' + response.assets[0].base64,
        };
        setImagePreview(imagePreview);
        setImageUrl(source);
        setImageType(response.assets[0].type);
      }
    });
  };
  //delete image
  const deleteImage = () => {
    Api.delete(`/api/v1/inward/product/image/remove/${productId}`).then(res => {
      setImageUrl('');
      setImageType('');
    });
  };

  const submit = async values => {
    const userId = await AsyncStorage.getItem('userId');

    Api.put(`/api/v1/inward/product/${productId}`, {
      productName: values.productName,
      createdBy: userId,
    }).then(res => {
      Api.put('api/v1/inward/product/upload', {
        productId: productId,
        image: imageUrl,
        imageType: imageType,
      });
      alert(res.data.message);
      props.navigation.navigate('inward_product_list');
    });
  };

  return (
    <View style={styles.mainView}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <Formik
          initialValues={{
            productName: productName,
            image: imageUrl ? imageUrl : '',
          }}
          validationSchema={productInwardEditSchema}
          onSubmit={(values, {resetForm}) => {
            submit(values, {resetForm});
          }}>
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
          }) => (
            <View>
              <View>
                <View style={{height: 663}}>
                  <KeyboardAvoidingView enabled>
                    <View style={styles.productSection}>
                      <Text style={styles.label}>Product Name</Text>
                      <View style={styles.SectionStyle}>
                        <TextInput
                          style={styles.textInputBoxStyle}
                          placeholder="Product Name"
                          name="productName"
                          value={values.productName}
                          onChangeText={handleChange('productName')}
                          onBlur={handleBlur('productName')}></TextInput>
                      </View>
                      <Text
                        type="error"
                        style={styles.errorText}
                        visible={errors.productName}>
                        {touched.productName && errors.productName}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.label}>Upload Product Image</Text>
                      <View style={styles.uploadImage}>
                        {imageUrl === '' ? (
                          <TouchableOpacity
                            name="image"
                            onPress={() => {
                              imageUpload();
                            }}
                            style={styles.eventImage}>
                            <Icon
                              name="cloud-upload"
                              size={40}
                              color="#0D59A9"
                            />
                            <Text name="image" style={styles.eventImageText}>
                              Upload Image
                            </Text>
                          </TouchableOpacity>
                        ) : (
                          <View style={styles.alignWidth}>
                            <TouchableOpacity>
                              <Image
                                source={
                                  imagePreview ? imagePreview : {uri: imageUrl}
                                }
                                style={styles.uploadImageStyle}
                              />
                            </TouchableOpacity>
                            <View style={styles.imageView}>
                              <TouchableOpacity
                                style={styles.uploadButton}
                                onPress={() => imageUpload()}>
                                <Text style={styles.imageUpload}>
                                  Upload Image
                                </Text>
                              </TouchableOpacity>
                              <TouchableOpacity
                                style={styles.removeButton}
                                onPress={() => {
                                  setImageUrl('');
                                  deleteImage();
                                }}>
                                <Text style={styles.imageUpload}>
                                  Remove Image
                                </Text>
                              </TouchableOpacity>
                            </View>
                          </View>
                        )}
                      </View>
                      {imageUrl === '' ? (
                        <HelperText
                          type="error"
                          visible={errors.image}
                          style={styles.errorText}>
                          {touched.image && errors.image}
                        </HelperText>
                      ) : null}
                    </View>

                    <View style={styles.createSectionStyle}>
                      <TouchableOpacity
                        style={styles.createButton}
                        onPress={handleSubmit}>
                        <Text style={styles.createButtonText}>
                          Save Changes
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </KeyboardAvoidingView>
                </View>
              </View>
            </View>
          )}
        </Formik>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },

  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },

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
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  textInputBoxStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
  },
  uploadImage: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingBottom: 0,
    paddingTop: 10,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  eventImage: {
    marginTop: 5,
    width: '100%',
    height: 150,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    borderColor: 'gray',
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  eventImageText: {
    justifyContent: 'center',
    alignSelf: 'center',
    color: 'gray',
    padding: 10,
  },
  imageWidth: {
    width: '100%',
  },
  productSection: {
    marginTop: '10%',
    width: '100%',
  },
  createSectionStyle: {
    width: '100%',
    marginTop: '35%',
    borderRadius: 15,
    padding: 20,
  },
  uploadButton: {
    width: 100,
    backgroundColor: 'blue',
    height: 40,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  removeButton: {
    width: 100,
    backgroundColor: 'red',
    height: 40,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  uploadText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
  uploadImageStyle: {
    width: '100%',
    padding: 15,
    height: 200,
    borderRadius: 10,
  },
  imageView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    padding: 16,
  },
  alignWidth: {width: '100%'},
  imageUpload: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
});
