import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  RefreshControl,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Api from '../../Api';
import {StyleSheet} from 'react-native';
import {Row, Rows, Table, TableWrapper} from 'react-native-table-component';
import moment from 'moment';

function PaymentReport(props) {
  const [paymentDetails, setPaymentDetails] = useState(
    props?.route?.params?.paymentDetails,
  );
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const header = ['Payment Type', 'Date', 'Paid Amount'];
  const noReportContent = [['No Reports To Display...!']];

  let totalPaidAmount = 0;

  data?.map(list => {
    totalPaidAmount = totalPaidAmount + parseInt(list?.billAmount);
  });

  let paymentData = data?.map((list, index) => {
    return [
      list?.isCashPayment === true ? 'Cash' : 'RTGS',
      moment(list?.billDate).format('DD MMM YYYY'),
      list?.billAmount,
    ];
  });

  const getReportDetails = () => {
    Api.get(
      `/api/v1/inward/product/billing/report/get/${paymentDetails?.id}`,
    ).then(res => {
      const data = res?.data?.getReport;
      setData(data);
      setIsLoading(false);
      setRefreshing(false);
    });
  };

  useEffect(() => {
    getReportDetails();
  }, []);

  return (
    <View style={styles.mainDiv}>
      {isLoading ? (
        <View style={{flex: 1, justifyContent: 'center'}}>
          <ActivityIndicator size={38} color={'#0D59A9'} />
        </View>
      ) : (
        <View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              padding: 20,
              paddingBottom: 0,
              height: '8%',
            }}>
            <View
              style={{
                flexDirection: 'row',
              }}>
              <Text>Dealer : </Text>
              <Text style={{paddingLeft: 10, fontWeight: 'bold'}}>
                {paymentDetails?.dealerName}
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
              }}>
              <Text>Total Amount : </Text>
              <Text style={{paddingLeft: 10, fontWeight: 'bold'}}>
                {paymentDetails?.totalAmount === 'NaN'
                  ? '-'
                  : paymentDetails?.totalAmount}
              </Text>
            </View>
          </View>
          <View
            style={{
              height: '77%',
              padding: 20,
              paddingTop: 0,
              paddingBottom: 8,
            }}>
            <View style={{height: '90%'}}>
              <Table
                borderStyle={{
                  borderWidth: 1,
                  borderColor: 'black',
                }}>
                <Row
                  data={header}
                  style={{backgroundColor: '#0D59A9'}}
                  height={40}
                  flexArr={[1, 1, 1]}
                  textStyle={{
                    textAlign: 'center',
                    fontSize: 11,
                    color: '#fff',
                    fontWeight: 'bold',
                  }}
                />
                <ScrollView
                  refreshControl={
                    <RefreshControl
                      refreshing={refreshing}
                      onRefresh={() => {
                        setRefreshing(true);
                        getReportDetails();
                      }}
                      colors={['#0D59A9']}
                      progressBackgroundColor="#fff"
                    />
                  }
                  showsVerticalScrollIndicator={false}>
                  <TableWrapper
                    borderStyle={{borderWidth: 1, borderRightWidth: 1}}
                    style={{
                      flexDirection: 'row',
                    }}>
                    <Rows
                      data={
                        paymentData?.length > 0 ? paymentData : noReportContent
                      }
                      flexArr={paymentData?.length > 0 ? [1, 1, 1] : [1]}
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
          <View
            style={{
              backgroundColor: '#dddddd',
              height: '15%',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <View style={{flexDirection: 'row'}}>
              <Text style={{fontSize: 16}}>Total Paid Amount</Text>
              <Text style={{fontWeight: 'bold', fontSize: 16}}>
                : {totalPaidAmount ? totalPaidAmount : 0}
              </Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

export default PaymentReport;

const styles = StyleSheet.create({
  mainDiv: {flex: 1, backgroundColor: '#fff'},
});
