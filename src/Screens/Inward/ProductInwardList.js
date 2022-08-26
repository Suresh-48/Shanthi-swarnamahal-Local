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

export default function productInwardList({navigation}) {
  const [cardList, setCardList] = useState([
    {key: 'Gorgeous Gems', value: 1},
    {key: 'Rose Jewellers', value: 2},
    {key: 'Coraline Jewellers', value: 3},
    {key: 'The Royal Bloom', value: 4},
    {key: 'Winterfairy Jewelry', value: 5},
    {key: 'Spring Jewellers', value: 6},
  ]);

  const randomHex = () => {
    let letters = '456789ABCDE';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 11)];
    }
    return color;
  };
  return (
    <View style={{flex: 1}}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          flex: 1,
          justifyContent: 'center',
          alignContent: 'center',
        }}>
        <View style={styles.ContainerExplore}>
          <KeyboardAvoidingView enabled>
            <FlatList
              data={cardList}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={{
                    justifyContent: 'center',
                    borderRadius: 15,
                    flex: 1,
                    alignItems: 'center',
                    height: 140,
                    width: 100,
                    marginTop: 40,
                    marginLeft: 10,
                    padding: 10,

                    backgroundColor: randomHex(),
                  }}>
                  <Text style={styles.CardText}> {item.key} </Text>
                </TouchableOpacity>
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
    justifyContent: 'center',
    flex: 1,
    margin: 10,
  },

  CardText: {
    color: '#fff',
    padding: 10,
    fontSize: 20,
    fontWeight: 'bold',
    justifyContent: 'center',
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
});
