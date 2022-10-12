import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';

export default function InwardProductList({navigation}) {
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
                      backgroundColor: randomHex(),
                      borderRadius: 5,
                    }}>
                    <Text style={styles.CardText}> {item.key} </Text>
                  </TouchableOpacity>
                </View>
              )}
              numColumns={2}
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
    color: '#fff',
    padding: 5,
    fontSize: 20,
    fontWeight: 'bold',
  },
  cardAlign: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 120,
    margin: 10,
    borderRadius: 5,
  },
  skipButton: {
    width: '90%',
    backgroundColor: '#2348AB',
    borderRadius: 10,
    height: 50,
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    marginRight: 20,
    marginBottom: 20,
  },
  skipText: {
    flex: 1,
    color: '#fff',
    padding: 10,
    fontSize: 22,
    textAlign: 'center',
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
});
