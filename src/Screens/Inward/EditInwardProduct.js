import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Modal,
  PermissionsAndroid,
  ActivityIndicator,
} from 'react-native';
import {Formik} from 'formik';
import * as yup from 'yup';
import Icon from 'react-native-vector-icons/FontAwesome';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {HelperText} from 'react-native-paper';
import Api from '../../Api';

export default function EditInwardProduct(props) {
  const [productId, setProductId] = useState(props?.route?.params?.product.id);
  const [productName, setProductName] = useState(props?.route?.params?.product);
  const [imageUrl, setImageUrl] = useState('');
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [data, setData] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [imgData, setImgData] = useState('');
  const [deleteId, setDeleteId] = useState('');
  const [deleteModal, setDeleteModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const productInwardEditSchema = yup.object().shape({
    productName: yup.string().required('Product Name is required'),
    image:
      data?.length === 0
        ? yup
            .string()
            .typeError('Image is required')
            .required('Image is required')
        : null,
  });

  const openGallery = () => {
    let options = {
      storageOptions: {
        path: 'images',
      },
      maxWidth: 1000,
      maxHeight: 1000,
      quality: 1,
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
        const nextId = data.length + 1;
        setData(prevData => [
          ...prevData,
          {
            id: nextId,
            imagePreview: imagePreview,
            source: source,
            imageType: response.assets[0].type,
          },
        ]);
        setImagePreview(imagePreview);
        setImageUrl(source);
        setImageType(response.assets[0].type);
      }
    });
  };

  const openCamera = async () => {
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
          const nextId = data.length + 1;
          setData(prevData => [
            ...prevData,
            {
              id: nextId,
              imagePreview: imagePreview,
              source: source,
              imageType: response.assets[0].type,
            },
          ]);

          setImagePreview(imagePreview);
          setImageUrl(source);
          setImageType(response.assets[0].type);
        }
      });
    } else {
      console.log('Camera permission denied');
    }
  };

  const getProductDetails = () => {
    Api.get(`/api/v1/inward/product/${productId}`).then(res => {
      setProductName(res?.data?.data);
      setData(res?.data?.data?.imageUrl);
    });
  };

  const submit = async values => {
    setIsLoading(true);
    Api.put(`/api/v1/inward/product/${productId}`, {
      productName: values.productName,
      categoryName: values.categoryName,
      productOpeningBalance: values.productOpeningBalance,
      images: data,
    }).then(res => {
      setIsLoading(false);
      alert(res.data.message);
      props.navigation.navigate('inward_tab_root', {
        index: props?.route?.params?.index,
        proId: props?.route?.params?.product?.id,
      });
    });
  };

  const handleRemoveRow = () => {
    if (data.length > 1) {
      if (deleteId) {
        setData(prevData => prevData.filter(item => item.id !== deleteId));
        setDeleteModal(false);
      } else {
        Api.patch(`/api/v1/inward/product/remove/image/${productId}`, {
          images: imgData,
        }).then(res => {
          setData(prevData => prevData.filter(item => item !== imgData));
          setDeleteModal(false);
        });
      }
    } else {
      setDeleteModal(false);
      alert('Product should have atleast a Image');
    }
  };

  const confirmDelete = () => {
    setOpenModal(false);
    setDeleteModal(true);
  };

  useEffect(() => {
    getProductDetails();
  }, []);

  return (
    <View style={styles.mainView}>
      <Formik
        initialValues={{
          productName: productName?.productName,
          categoryName: productName?.categoryName,
          productOpeningBalance: productName?.productOpeningBalance,
          image: imageUrl ? null : '',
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
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
            }}>
            {isLoading ? (
              <ActivityIndicator size={38} color={'#0D59A9'} />
            ) : (
              <ScrollView
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}>
                <View>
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

                    <View style={styles.productSectionSec}>
                      <Text style={styles.label}>Product Category</Text>
                      <View style={styles.SectionStyle}>
                        <TextInput
                          style={styles.textInputBoxStyle}
                          placeholder="Category Name"
                          name="categoryName"
                          value={values.categoryName}
                          onChangeText={handleChange('categoryName')}
                          onBlur={handleBlur('categoryName')}
                        />
                      </View>
                      <Text
                        type="error"
                        style={styles.errorText}
                        visible={errors.categoryName}>
                        {touched.categoryName && errors.categoryName}
                      </Text>
                    </View>

                    <View style={styles.productSectionSec}>
                      <Text style={styles.label}>Product Opening Balance</Text>
                      <View style={styles.SectionStyle}>
                        <TextInput
                          style={styles.textInputBoxStyle}
                          placeholder="Product Opening Balance"
                          name="productOpeningBalance"
                          value={values?.productOpeningBalance?.toString()} // Convert number to string
                          onChangeText={handleChange('productOpeningBalance')}
                          onBlur={handleBlur('productOpeningBalance')}
                          keyboardType="numeric"
                        />
                      </View>
                      <Text
                        type="error"
                        style={styles.errorText}
                        visible={errors.productOpeningBalance}>
                        {touched.productOpeningBalance &&
                          errors.productOpeningBalance}
                      </Text>
                    </View>

                    <View>
                      <Text style={styles.label}>Upload Product Image</Text>
                      <View style={styles.uploadImage}>
                        {data?.length === 0 ? (
                          <TouchableOpacity
                            name="image"
                            onPress={() => {
                              setLaunchModalOpen(true);
                            }}
                            style={styles.eventImage}>
                            <Icon
                              name="cloud-upload"
                              size={40}
                              color="#0D59A9"
                            />
                            <Text name="image" style={styles.eventImageText}>
                              Add Image
                            </Text>
                          </TouchableOpacity>
                        ) : (
                          <View style={styles.alignWidth}>
                            <ScrollView showsVerticalScrollIndicator={false}>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  flexWrap: 'wrap',
                                  height: '100%',
                                  justifyContent: 'center',
                                }}>
                                {data?.map(item => (
                                  <TouchableOpacity
                                    style={styles.touch}
                                    onPress={() => {
                                      setImgData(item);
                                      setOpenModal(true);
                                    }}>
                                    <Image
                                      source={
                                        item?.imagePreview
                                          ? item?.imagePreview
                                          : {uri: item}
                                      }
                                      style={styles.uploadImageStyle}
                                    />
                                  </TouchableOpacity>
                                ))}
                              </View>
                            </ScrollView>
                            {/* <TouchableOpacity>
                              <Image
                                source={
                                  imagePreview ? imagePreview : {uri: imageUrl}
                                }
                                style={styles.uploadImageStyle}
                              />
                            </TouchableOpacity> */}
                            {/* <View style={styles.imageView}>
                              <TouchableOpacity
                                style={styles.uploadButton}
                                onPress={() => setLaunchModalOpen(true)}>
                                <Text style={styles.imageUpload}>
                                  Upload Image
                                </Text>
                              </TouchableOpacity>
                              <TouchableOpacity
                                style={styles.removeButton}
                                onPress={() => {
                                  setImageUrl('');
                                }}>
                                <Text style={styles.imageUpload}>
                                  Remove Image
                                </Text>
                              </TouchableOpacity>
                            </View> */}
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
                      <View style={styles.ImgUpload}>
                        <TouchableOpacity
                          style={styles.ImgUploadButton}
                          onPress={() => {
                            setLaunchModalOpen(true);
                          }}>
                          <Text style={styles.createButtonText}>Add Image</Text>
                        </TouchableOpacity>
                      </View>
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
              </ScrollView>
            )}
          </View>
        )}
      </Formik>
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

      <Modal
        animationType="fade"
        transparent={true}
        visible={openModal}
        onRequestClose={() => setOpenModal(false)}>
        <View style={styles.imgCenteredView}>
          <View style={styles.imgModalView}>
            <Image
              source={
                imgData?.imagePreview ? imgData?.imagePreview : {uri: imgData}
              }
              style={styles.empDoc}
            />
          </View>
          <View
            style={{
              marginTop: 50,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setOpenModal(false)}>
              <Text style={styles.imageUpload}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => {
                confirmDelete();
                setDeleteId(imgData?.id);
              }}>
              <Text style={styles.imageUpload}>Delete Image</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={deleteModal}
        onRequestClose={() => setDeleteModal(false)}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={{fontSize: 16, padding: 10}}>
              Are you sure want to Delete?
            </Text>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 100,
                  height: 40,
                  borderRadius: 5,
                  backgroundColor: 'gray',
                  margin: 5,
                }}
                onPress={() => {
                  setDeleteModal(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 100,
                  height: 40,
                  borderRadius: 5,
                  backgroundColor: '#D22B2B',
                  margin: 5,
                }}
                onPress={() => handleRemoveRow()}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Ok</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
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
  productSectionSec: {
    width: '100%',
  },
  createSectionStyle: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
  },
  uploadButton: {
    width: 100,
    backgroundColor: '#0D59A9',
    height: 40,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  removeButton: {
    width: 100,
    backgroundColor: '#D22B2B',
    height: 40,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  uploadImageStyle: {
    width: '100%',
    padding: 15,
    height: '100%',
    borderRadius: 5,
  },
  imageView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    padding: 16,
  },
  touch: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 5,
    width: '27%',
    height: 80,
    elevation: 9,
    margin: '2%',
  },
  alignWidth: {width: '100%', height: 190, borderWidth: 1, borderRadius: 5},
  imageUpload: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
  modalViewAudio: {
    width: 300,
    // height: 200,
    backgroundColor: 'white',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: '#dfe0e2',
    padding: 30,
  },
  centeredViewAudio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
  },
  ImgUpload: {
    width: '100%',
    padding: 20,
    paddingTop: 0,
    alignItems: 'flex-end',
  },
  ImgUploadButton: {
    backgroundColor: '#0D59A9',
    width: '50%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  imgModalView: {
    width: 300,
    height: 300,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 5,
  },
  imgCenteredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.98,
  },
  empDoc: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    resizeMode: 'stretch',
  },
  cancelButton: {
    width: 120,
    backgroundColor: '#0D59A9',
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    marginRight: 10,
  },
});
