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
import Icon from 'react-native-vector-icons/FontAwesome';
import ImagePicker from 'react-native-image-picker';

export default function productInward({navigation}) {
  const [image, setImage] = useState(null);
  const [imagePath, setImagePath] = useState();
  const [imageType, setImageType] = useState();

  const productInwardSchema = yup.object().shape({
    productName: yup.string().required('Product Name Is Required'),
    agentName: yup.string().required('Agent Name Is Required'),
    qunatity: yup.string().required('Qunatity Is Required'),
    damageProduct: yup.string().required('Damage Products Is Required'),
  });

  const imageUpload = () => {
    ImagePicker.showImagePicker(options, response => {
      if (response.didCancel) {
        setImage(null);
        setImagePath(null);
        setImageType(null);
      } else {
        const image = response.data;
        const path = response.fileName;
        const type = response.type;
        setImage(image);
        setImagePath(path);
        setImageType(type);
      }
    });
  };
  return (
    <View style={styles.mainBody}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          flex: 1,
          justifyContent: 'center',
          alignContent: 'center',
        }}>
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
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-evenly',
                    padding: 16,
                  }}>
                  {image === null ? (
                    <TouchableOpacity
                      style={styles.uploadButton}
                      onPress={() => imageUpload()}>
                      <Icon
                        name="cloud-upload"
                        type="font-awesome"
                        size={40}
                        style={styles.eventIcon}
                        color="#0674E3"
                      />
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.eventImageUpdated}>
                      <Image
                        source={{
                          uri: `data:${imageType};base64,` + image,
                        }}
                        resizeMode="cover"
                        style={styles.imagePathView}
                      />
                      <View style={styles.eventRemoveImage}>
                        <TouchableOpacity
                          onPress={() => this.imageUpload()}
                          style={{
                            width: '65%',
                            flexDirection: 'row',
                            alignSelf: 'center',
                          }}>
                          <Icon
                            name="cloud-upload"
                            size={20}
                            type="font-awesome"
                            style={{alignSelf: 'center', paddingRight: 5}}
                            color="#0674E3"
                          />
                          <Text style={styles.imagePathText}>Upload Image</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => {
                            setImage(null);
                          }}
                          style={{
                            width: '65%',
                            flexDirection: 'row',
                            alignSelf: 'center',
                          }}>
                          <Icon
                            name="circle-with-cross"
                            type={'entypo'}
                            size={20}
                            style={{alignSelf: 'center', paddingRight: 5}}
                            color="#d9534f"
                          />
                          <Text style={styles.imagePathText}>Remove Image</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}
                </View>

                <View style={styles.sectionStyle}>
                  <TouchableOpacity
                    style={styles.buttonStyle}
                    activeOpacity={0.5}
                    onPress={handleSubmit}>
                    <Text style={styles.buttonTextStyle}>Create Product</Text>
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

  label: {
    fontWeight: 'bold',
    fontSize: 15,
    paddingLeft: 15,
    color: '#0D59A9',
  },
  sectionStyle: {
    width: '100%',
    borderRadius: 10,
    padding: 15,
    paddingTop: 5,
    justifyContent: 'center',
  },
  textInputBoxStyle: {
    borderRadius: 10,
    borderWidth: 1,
    width: '100%',
    margin: '1%',
    height: 40,
    padding: 10,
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
    marginTop: 5,
    width: '80%',
    height: 120,
    alignSelf: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    borderColor: 'gray',
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  removeButton: {
    width: 100,
    backgroundColor: 'red',
    height: 40,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  imageIcon: {
    alignSelf: 'center',
    paddingBottom: 10,
  },
});
