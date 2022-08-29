import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import {Formik} from 'formik';
import * as yup from 'yup';
// import {Icon} from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';
import ImagePicker from 'react-native-image-picker';

export default function ProductInward({navigation}) {
  const [image, setImage] = useState(null);
  const [imagePath, setImagePath] = useState();
  const [imageType, setImageType] = useState();
  const [imageuri, setImageuri] = useState('');

  const productInwardSchema = yup.object().shape({
    productName: yup.string().required('Product Name Is Required'),
    agentName: yup.string().required('Agent Name Is Required'),
    qunatity: yup.string().required('Qunatity Is Required'),
    damageProduct: yup.string().required('Damage Products Is Required'),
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
        const source = {
          uri: 'data:image/jpeg;base64,' + response.assets[0].base64,
        };
        setImageuri(source);
      }
    });
  };
  return (
    <View style={styles.mainBody}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollStyle}>
        <Formik
          initialValues={{
            productName: '',
            agentName: '',
            qunatity: '',
            damageProduct: '',
          }}
          validationSchema={productInwardSchema}
          onSubmit={values => console.log('formik test')}>
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            isValid,
            touched,
          }) => (
            <View>
              <KeyboardAvoidingView enabled>
                <Text style={styles.label}>Product Name</Text>
                <View style={styles.sectionStyle}>
                  <TextInput
                    style={styles.textInputBoxStyle}
                    placeholder="Product Name"
                    name="productName"
                    value={values.productName}
                    onChangeText={handleChange('productName')}
                    onBlur={handleBlur('productName')}></TextInput>
                  <Text
                    type="error"
                    style={styles.errorText}
                    visible={errors.productName}>
                    {touched.productName && errors.productName}
                  </Text>
                </View>

                <Text style={styles.label}>Agent Name</Text>
                <View style={styles.sectionStyle}>
                  <TextInput
                    style={styles.textInputBoxStyle}
                    placeholder="Agent Name"
                    name="agentName"
                    value={values.agentName}
                    onChangeText={handleChange('agentName')}
                    onBlur={handleBlur('agentName')}></TextInput>
                  <Text
                    type="error"
                    style={styles.errorText}
                    visible={errors.agentName}>
                    {touched.agentName && errors.agentName}
                  </Text>
                </View>
                <Text style={styles.label}>Qunatity</Text>
                <View style={styles.sectionStyle}>
                  <TextInput
                    style={styles.textInputBoxStyle}
                    placeholder="Quantity"
                    name="quantity"
                    value={values.qunatity}
                    onChangeText={handleChange('qunatity')}
                    onBlur={handleBlur('qunatity')}></TextInput>
                  <Text
                    type="error"
                    style={styles.errorText}
                    visible={errors.qunatity}>
                    {touched.qunatity && errors.qunatity}
                  </Text>
                </View>
                <Text style={styles.label}>Damage Products</Text>
                <View style={styles.sectionStyle}>
                  <TextInput
                    style={styles.textInputBoxStyle}
                    name="damageProduct"
                    value={values.damageProduct}
                    placeholder="Damage Products"
                    onChangeText={handleChange('damageProduct')}
                    onBlur={handleBlur('damageProduct')}></TextInput>
                  <Text
                    type="error"
                    style={styles.errorText}
                    visible={errors.damageProduct}>
                    {touched.damageProduct && errors.damageProduct}
                  </Text>
                </View>
                <Text style={styles.label}>Upload Product Image</Text>
                <View style={styles.uploadImage}>
                  {imageuri === '' ? (
                    <TouchableOpacity
                      name="image"
                      onPress={() => {
                        imageUpload();
                      }}
                      style={styles.eventImage}>
                      <Icon name="cloud-upload" size={40} color="#0D59A9" />
                      <Text name="image" style={styles.eventImageText}>
                        Upload Image
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.imageWidth}>
                      <TouchableOpacity>
                        <Image
                          source={imageuri}
                          style={styles.uploadImageStyle}
                        />
                      </TouchableOpacity>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-evenly',
                          padding: 16,
                        }}>
                        <TouchableOpacity
                          style={styles.uploadButton}
                          onPress={() => imageUpload()}>
                          <Text style={styles.uploadText}>Upload Image</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.removeButton}
                          onPress={() => setImageuri('')}>
                          <Text style={styles.uploadText}>Remove Image</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}
                </View>

                <View style={styles.createSectionStyle}>
                  <TouchableOpacity
                    style={styles.createButton}
                    onPress={handleSubmit}>
                    <Text style={styles.createButtonText}>Create</Text>
                  </TouchableOpacity>
                </View>
              </KeyboardAvoidingView>
            </View>
          )}
        </Formik>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
  },
  scrollStyle: {
    flex: 1,
    marginTop: 15,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  imageWidth: {width: '100%'},
  sectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  textInputBoxStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
  },
  uploadText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
  buttonStyle: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 40,
    borderRadius: 10,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonTextStyle: {
    color: '#ffffff',
    paddingVertical: 10,
    fontSize: 16,
  },
  errorText: {
    fontSize: 10,
    color: 'red',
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
  imageIcon: {
    alignSelf: 'center',
    paddingBottom: 10,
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
  uploadImage: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingBottom: 0,
    paddingTop: 0,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  createSectionStyle: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingTop: 0,
    paddingBottom: 10,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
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
});