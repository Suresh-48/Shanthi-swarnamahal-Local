import React, {useEffect, useState} from 'react';
import {ActivityIndicator, ScrollView, StyleSheet, View} from 'react-native';
import {Row, Rows, Table, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import moment from 'moment';
import {Text} from 'react-native';

function OutwardProductReport(props) {
  const [productId, setProductId] = useState(props?.route?.params?.state?.id);
  const [quantity, setQuantity] = useState(props?.route?.params?.quantity);
  const [productData, setProductData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const header = ['Counter', 'Quantity', 'Given By', 'Date'];
  const noReportContent = [['No Reports To Display...!']];

  const productDataDetails = productData.map((list, index) => {
    return [
      list?.counter,
      list?.totalQty,
      list?.givenBy,
      moment(list?.date).format('DD MMM YYYY'),
    ];
  });

  const getIndividualProduct = () => {
    Api.get(`/api/v1/outward/product/list/get/product/${productId}`).then(
      res => {
        const data = res?.data?.productData;
        setProductData(data);
        setIsLoading(false);
      },
    );
  };

  useEffect(() => {
    getIndividualProduct();
  }, []);

  return (
    <View style={styles.container}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={styles.firtsView}>
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <View style={{flexDirection: 'row', paddingBottom: 10}}>
              <Text>Total Qty </Text>
              <Text style={{fontWeight: 'bold'}}> : {quantity?.totalQty}</Text>
            </View>
            <View style={{flexDirection: 'row', paddingBottom: 10}}>
              <Text>Available Qty </Text>
              <Text style={{fontWeight: 'bold'}}>
                {' '}
                : {quantity?.availableQty}
              </Text>
            </View>
          </View>
          <Table borderStyle={{borderWidth: 1, borderColor: 'black'}}>
            <Row
              data={header}
              style={{backgroundColor: '#0D59A9'}}
              height={40}
              flexArr={[1, 1, 1, 1]}
              textStyle={{
                textAlign: 'center',
                fontSize: 11,
                color: '#fff',
                fontWeight: 'bold',
              }}
            />
            <ScrollView showsVerticalScrollIndicator={false}>
              <TableWrapper
                borderStyle={{borderWidth: 1}}
                style={{
                  flexDirection: 'row',
                }}>
                <Rows
                  data={
                    productDataDetails?.length > 0
                      ? productDataDetails
                      : noReportContent
                  }
                  flexArr={productDataDetails?.length > 0 ? [1, 1, 1, 1] : [1]}
                  textStyle={{
                    textAlign: 'center',
                    fontSize: 11,
                    height: 25,
                    textAlignVertical: 'center',
                  }}
                />
              </TableWrapper>
            </ScrollView>
          </Table>
        </View>
      )}
    </View>
  );
}

export default OutwardProductReport;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  firtsView: {
    padding: 20,
    paddingBottom: 80,
  },
});
