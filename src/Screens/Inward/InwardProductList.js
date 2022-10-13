import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';

export default function InwardProductList({navigation}) {
  const [productData, setProductData] = useState([]);

  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      getInwardProductList();
    }
  }, [isFocused]);

  const getInwardProductList = () => {
    Api.get('/api/v1/inward/product/list').then(res => {
      setProductData(res.data.data);
    });
  };

  let productListData = productData?.map(list => {
    return {key: list?.productId?.productName, value: list?.productId};
  });
  return (
    <View style={styles.mainBody}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollStyle}>
        <View style={styles.editSectionStyle}>
          <TouchableOpacity
            onPress={() => navigation.navigate('create_product_inward')}
            style={styles.editButton}>
            <Text style={styles.createButtonText}>Create</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.ContainerExplore}>
          <KeyboardAvoidingView enabled>
            <FlatList
              data={productListData}
              renderItem={({item}) => (
                <View style={styles.cardAlign}>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('product_inward_details', {
                        product: item.value,
                      })
                    }
                    style={{
                      width: '100%',
                      height: '100%',
                      alignItems: 'center',
                      justifyContent: 'center',
                      alignContent: 'center',
                      borderRadius: 5,
                    }}>
                    <Image
                      source={{uri: item.value.imageUrl}}
                      style={styles.imageView}
                    />

                    <View
                      style={{
                        position: 'absolute',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text style={styles.CardText}> {item.key} </Text>
                    </View>
                  </TouchableOpacity>
                </View>
              )}
            />
          </KeyboardAvoidingView>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
  },
  ContainerExplore: {
    flex: 1,
    padding: 10,
    paddingTop: 30,
  },
  scrollStyle: {
    flex: 1,
    justifyContent: 'center',
    alignContent: 'center',
  },
  CardText: {
    color: 'black',
    padding: 5,
    fontSize: 20,
    fontWeight: 'bold',
  },
  cardAlign: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 190,
    margin: 10,
    borderRadius: 5,
  },

  editSectionStyle: {
    width: '70%',
    borderRadius: 10,
    padding: 19,
    paddingBottom: 2,
    paddingTop: 10,
    justifyContent: 'center',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  editButton: {
    backgroundColor: '#0D59A9',
    width: 150,
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  imageView: {
    width: '100%',
    height: '100%',
    borderRadius: 5,
    opacity: 0.4,
  },
});
