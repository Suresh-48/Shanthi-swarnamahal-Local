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

export default function ProductOutwardList({navigation}) {
  const [productData, setProductData] = useState([]);

  const isFocused = useIsFocused();

  const randomHex = () => {
    let letters = '456789ABCDE';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 11)];
    }
    return color;
  };

  useEffect(() => {
    if (isFocused) {
      getOutwardProductList();
    }
  }, [isFocused]);

  const getOutwardProductList = () => {
    Api.get('/api/v1/inward/product/list').then(res => {
      setProductData(res.data.data);
    });
  };

  let productListData = productData?.map(list => {
    return {key: list?.productId.productName, value: list};
  });
  return (
    <View style={styles.mainBody}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollStyle}>
        <View style={styles.ContainerExplore}>
          <KeyboardAvoidingView enabled>
            <FlatList
              data={productListData}
              renderItem={({item}) => (
                <View style={styles.cardAlign}>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('create_outward_product', {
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
                      source={{uri: item.value.productId.imageUrl}}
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
  imageView: {
    width: '100%',
    height: '100%',
    borderRadius: 5,
    opacity: 0.4,
  },
});
