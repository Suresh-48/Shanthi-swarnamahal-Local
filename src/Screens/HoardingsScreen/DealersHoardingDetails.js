import React, {useEffect, useState} from 'react';
import {ActivityIndicator, ScrollView, StyleSheet, View} from 'react-native';
import {Row, Rows, Table, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import moment from 'moment';
import {Text} from 'react-native';
import {Dropdown} from 'react-native-element-dropdown';

function DealersHoardingDetails(props) {
  const [isLoading, setIsLoading] = useState(true);
  const [headerNameData, setHeaderNameData] = useState([]);
  const [isHeaderLoading, setIsHeaderLoading] = useState(false);
  const [headerName, setHeaderName] = useState();
  const [headerData, setHeaderData] = useState([]);


  const header = ['Date', 'Place', 'Size', 'Amt', 'Status'];
  const noReportContent = [['No Reports To Display...!']];

  const productDataDetails = headerNameData.map((list, index) => {
    
    return [
      <Text style={{fontSize: 10, textAlign: 'center'}}>
        {list?.date ? moment(list?.date).format('DD MMM YYYY') : '-'}
      </Text>,
      <Text style={{fontSize: 10, textAlign: 'center'}}>{list?.place}</Text>,
      `${list?.flexWidth} x ${list?.flexWidth}`,
      <Text
        style={{
          fontSize: 10,
          textAlign: 'center',
        }}>
        {list?.totalRate}
      </Text>,
      list?.paymentStatus === 'Pending' ? (
        <Text
          style={{
            color: 'red',
            fontSize: 10,
            textAlign: 'center',
            fontWeight: 'bold',
          }}>
          {list?.paymentStatus}
        </Text>
      ) : (
        <Text
          style={{
            color: 'green',
            fontSize: 10,
            textAlign: 'center',
            fontWeight: 'bold',
          }}>
          {list?.paymentStatus}
        </Text>
      ),
    ];
  });

  const getHeaderData = value => {
    setIsLoading(true);
    Api.get('/api/v1/hoardings/dealers/header/list/details', {
      params: {
        dealerId: value,
      },
    }).then(res => {
      const data = res.data.getHoardingDatas;
      setHeaderData(data);
      setIsLoading(false);
    });
  };

  const getHoardingHeaderDetails = id => {
    setIsHeaderLoading(true);
    Api.get('/api/v1/hoardings/specific/header/dealer/list', {
      params: {
        dealerId: props?.route?.params?.state,
        headerId: id,
      },
    }).then(res => {
      const data = res?.data?.headerData;
      const isData = data?.filter((a, b) => a.paymentStatus === 'Paid');
      setHeaderNameData(isData);
      setIsHeaderLoading(false);
    });
  };

  // Header Dropdown List
  const headerList = headerData?.map(item => ({
    label: item?.hoardingsHeaderName,
    value: item?.hoardingsHeaderName,
    id: item?.id,
  }));

  useEffect(() => {
    getHeaderData(props?.route?.params?.state);
  }, []);

  return (
    <View style={styles.container}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={styles.firtsView}>
          <Text style={[styles.label, {marginTop: 10}]}>Header</Text>
          <View style={styles.pickerSelectView}>
            <Dropdown
              style={styles.button1}
              dropdownPosition="vertical"
              placeholderStyle={styles.placeholderStyle1}
              selectedTextStyle={styles.selectedTextStyle1}
              itemTextStyle={styles.styleText}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle1}
              data={headerList ? headerList : null}
              search
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder="Select Header Name"
              searchPlaceholder="Search..."
              value={headerName}
              onChange={e => {
                setHeaderName(e.value);
                getHoardingHeaderDetails(e?.id);
              }}
            />
          </View>
          <View style={{height: '94%'}}>
            <Table borderStyle={{borderWidth: 1, borderColor: 'black'}}>
              <Row
                data={header}
                style={{backgroundColor: '#0D59A9'}}
                height={30}
                flexArr={[0.8, 1.2, 0.8, 0.7, 0.5, 0.6]}
                textStyle={{
                  textAlign: 'center',
                  fontSize: 11,
                  color: '#fff',
                  fontWeight: 'bold',
                }}
              />
              <ScrollView showsVerticalScrollIndicator={false}>
                {isHeaderLoading ? (
                  <View
                    style={{
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <ActivityIndicator size={38} color={'#0D59A9'} />
                  </View>
                ) : (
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
                      flexArr={
                        productDataDetails?.length > 0
                          ? [0.8, 1.2, 0.8, 0.7, 0.5, 0.6]
                          : [1]
                      }
                      textStyle={{
                        textAlign: 'center',
                        fontSize: 11,
                        height: 25,
                        textAlignVertical: 'center',
                      }}
                    />
                  </TableWrapper>
                )}
              </ScrollView>
            </Table>
          </View>
        </View>
      )}
    </View>
  );
}

export default DealersHoardingDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  firtsView: {
    flex: 1,
    padding: 20,
    paddingBottom: 80,
  },
  pickerSelectView: {
    width: '100%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 40,
    marginTop: 2,
    marginBottom: 20,
  },
  button1: {
    borderRadius: 5,
    paddingLeft: 10,
    color: 'black',
    width: '100%',
    height: '100%',
  },
  placeholderStyle1: {
    fontSize: 14,
    color: '#A6A6A6',
  },
  selectedTextStyle1: {
    fontSize: 14,
    color: 'black',
  },
  iconStyle1: {
    width: 20,
    height: 20,
    marginRight: 15,
  },
  styleText: {fontSize: 15},
});
