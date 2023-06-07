import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {Row, Rows, Table, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import moment from 'moment';

function OutwardProductReport(props) {
  const [productId, setProductId] = useState(props?.route?.params?.state?.id);
  const noReportContent = [['No Reports To Display...!']];

  const [productData, setProductData] = useState([]);
  console.log('productData', productData);
  const header = ['Counter', 'Quantity', 'Given By', 'Date'];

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
      },
    );
  };

  useEffect(() => {
    getIndividualProduct();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.firtsView}>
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
