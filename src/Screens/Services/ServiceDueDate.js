import React, {useEffect, useState} from 'react';
import {ActivityIndicator, StyleSheet, View, ScrollView} from 'react-native';
import {Dropdown} from 'react-native-element-dropdown';
import Api from '../../Api';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import moment from 'moment';

function ServiceDueDate() {
  const [isLoading, setIsLoading] = useState(false);
  const [getAgencyName, setGetAgencyName] = useState([]);
  const [agencyData, setAgencyData] = useState('');
  const [agencyDetails, setAgencyDetails] = useState([]);

  const header = ['Agency', 'Technician', 'Type of Service', 'Due Date'];

  const noReportContent = [['Please Select Agency!!']];

  const getAllMasterData = () => {
    Api.get('/api/v1/master/').then(res => {
      const data = res?.data?.data;
      setGetAgencyName(data);
    });
  };

  const technicianDealer = getAgencyName.filter(
    item => item?.category === 'Technician',
  );

  const categoryData = technicianDealer?.map(item => ({
    label: item?.agencyName,
    value: item?.agencyName,
    id: item?.id,
  }));

  let agencyTableData = agencyDetails.map((item, index) => {
    return [
      item?.agencyName,
      item?.technicianName,
      item?.services,
      moment(item?.nextDueDate).format('DD MMM YYYY'),
    ];
  });

  const handleAgencyData = values => {
    setIsLoading(true);
    Api.get('/api/v1/services/get/agencyName', {
      params: {
        agencyName: values.label,
      },
    }).then(res => {
      setAgencyDetails(res?.data?.agencyData);
      setIsLoading(false);
    });
  };

  useEffect(() => {
    getAllMasterData();
  }, []);

  return (
    <View style={styles.container}>
      {isLoading ? (
        <View style={{flex: 1, justifyContent: 'center'}}>
          <ActivityIndicator size={38} color={'#0D59A9'} />
        </View>
      ) : (
        <View style={{padding: 20}}>
          <View style={styles.editSectionStyle}>
            <Dropdown
              style={styles.button}
              dropdownPosition="vertical"
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={categoryData ? categoryData : null}
              containerStyle={styles.tt}
              search
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder="Select Agency"
              searchPlaceholder="Search..."
              value={agencyData.label}
              onChange={e => {
                setAgencyData(e);
                handleAgencyData(e);
              }}
            />
          </View>

          <View style={{height: '89%'}}>
            <Table borderStyle={{borderWidth: 1, borderColor: 'black'}}>
              <Row
                data={header}
                style={{backgroundColor: '#0D59A9'}}
                height={40}
                flexArr={[1, 1, 1, 0.8]}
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
                      agencyTableData?.length > 0
                        ? agencyTableData
                        : noReportContent
                    }
                    flexArr={agencyTableData?.length > 0 ? [1, 1, 1, 0.8] : [1]}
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
      )}
    </View>
  );
}

export default ServiceDueDate;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  editSectionStyle: {
    flexDirection: 'row',
    width: '100%',
    borderRadius: 5,
    margin: 10,
    marginRight: 0,
    marginLeft: 0,
    justifyContent: 'space-between',
    padding: 10,
    paddingLeft: 0,
    paddingRight: 0,
    height: '7%',
  },
  button: {
    height: 40,
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 5,
    paddingLeft: 10,
    color: 'black',
    borderWidth: 1,
    fontSize: 16,
  },
  placeholderStyle: {
    fontSize: 16,
    color: '#A6A6A6',
  },
  selectedTextStyle: {
    fontSize: 16,
    color: 'black',
  },
  inputSearchStyle: {
    height: 45,
    fontSize: 12,
  },
  iconStyle: {
    width: 20,
    height: 20,
    marginRight: 20,
  },
  editButton: {
    backgroundColor: '#0D59A9',
    width: 100,
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
});