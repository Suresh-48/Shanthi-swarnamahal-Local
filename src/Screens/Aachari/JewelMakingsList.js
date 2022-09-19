import React, {useEffect, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import {Card} from 'react-native-paper';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';
import moment from 'moment';

export default function JewelMakingsList(props) {
  const isFocused = useIsFocused();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getJewelMakingData = () => {
    Api.get('api/v1/jewel/get/all').then(res => {
      const data = res?.data?.data?.data;
      setData(data);
      setIsLoading(false);
    });
  };

  useEffect(() => {
    if (isFocused) {
      getJewelMakingData();
    }
    return () => {
      setIsLoading(true);
    };
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={styles.mainSec}>
          <View style={styles.editSectionStyle}>
            <TouchableOpacity
              onPress={() => props.navigation.navigate('jewel_making')}
              style={styles.editButton}>
              <Text style={styles.createButtonText}>Create</Text>
            </TouchableOpacity>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled">
            {data?.length > 0
              ? data?.map(list => (
                  <View style={{alignItems: 'center'}}>
                    <Card style={styles.cardStyle}>
                      <TouchableOpacity
                        style={{
                          flexDirection: 'row',
                          height: '100%',
                          alignItems: 'center',
                        }}
                        onPress={() =>
                          props.navigation.navigate('jewel_making_edit', {
                            jewelDetails: list,
                          })
                        }>
                        <View>
                          <Text style={styles.cardLeftText}>
                            jewellery Model
                          </Text>
                          <Text style={styles.cardLeftText}>Status</Text>
                          <Text style={styles.cardLeftText}>Delivery Date</Text>
                        </View>
                        <View style={{padding: 10}}>
                          <Text style={styles.colonStyle}> :</Text>
                          <Text style={styles.colonStyle}> :</Text>
                          <Text style={styles.colonStyle}> :</Text>
                        </View>
                        <View style={{width: '50%'}}>
                          <Text style={styles.cardRightText} numberOfLines={1}>
                            {list?.jewelModel}
                          </Text>
                          <Text style={styles.cardRightText}>
                            {list?.status}
                          </Text>
                          <Text style={styles.cardRightText}>
                            {moment(list?.deliveryDate).format('DD MMM YYYY')}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </Card>
                  </View>
                ))
              : null}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  cardStyle: {
    borderRadius: 10,
    elevation: 10,
    width: '85%',
    height: 120,
    margin: 10,
  },
  cardLeftText: {padding: 7, paddingLeft: 15, fontSize: 14, fontWeight: 'bold'},
  colonStyle: {padding: 7, fontSize: 15, fontWeight: 'bold'},
  cardRightText: {padding: 7, paddingLeft: 10, fontSize: 14},
  editSectionStyle: {
    width: '85%',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    padding: 15,
    paddingRight: 0,
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  editButton: {
    backgroundColor: '#0D59A9',
    width: 150,
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
  },
  mainSec: {flex: 1},
});
