import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
} from 'react-native';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Trash from 'react-native-vector-icons/FontAwesome';
import {Dropdown} from 'react-native-element-dropdown';
import {useIsFocused} from '@react-navigation/native';

const CreateInwardProductBilling = props => {
  const [data, setData] = useState([]);
  const [dealerDropdown, setDealerDropdown] = useState('');
  const [dealerData, setDealerData] = useState([]);
  const [dealerId, setDealerId] = useState('');
  const [productDetails, setProductDetails] = useState([]);

  const isFocused = useIsFocused();

  const noReportContent = [['No Reports To Display...!']];

  const productCategoryDetails = productDetails?.map(item => ({
    label: item.productName,
    value: item.productName,
    id: item.id,
    categoryId: item,
  }));

  const dealerDetails = dealerData?.map(item => ({
    label: item.agencyName,
    value: item.agencyName,
    id: item.id,
  }));

  let valueOfTotalAMount = 0;

  data.map(list => {
    valueOfTotalAMount =
      valueOfTotalAMount + list?.totalCost ? list?.totalCost : 0;
  });

  let finalAmount = valueOfTotalAMount.toString();

  const headers = ['Product', 'Qty', 'Damage', 'Cost', 'Total', 'Del'];

  let billingData = data?.map((item, index) => {
    return [
      <View
        style={{padding: 5, paddingLeft: 0, paddingRight: 0, paddingBottom: 0}}>
        <Dropdown
          style={styles.button1}
          dropdownPosition="vertical"
          placeholderStyle={styles.placeholderStyle1}
          selectedTextStyle={styles.selectedTextStyle1}
          itemTextStyle={styles.styleText}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle1}
          data={productCategoryDetails ? productCategoryDetails : null}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder="Select Product"
          searchPlaceholder="Search..."
          value={item.name}
          onChange={e => {
            handleProductName(e.label, item.id, e?.categoryId?.id);
          }}
        />
      </View>,

      <View
        style={{padding: 5, paddingLeft: 0, paddingRight: 0, paddingBottom: 0}}>
        <TextInput
          style={styles.input}
          onChangeText={text => handleTotalQty(text, item.id)}
          value={item.totalQty}
          placeholder="Qty"
          keyboardType="numeric"
        />
      </View>,
      <View
        style={{padding: 5, paddingLeft: 0, paddingRight: 0, paddingBottom: 0}}>
        <TextInput
          style={styles.input}
          onChangeText={text => handleDamageQty(text, item.id)}
          value={item.damageQty}
          placeholder="Damage"
          keyboardType="numeric"
        />
      </View>,
      <View
        style={{padding: 5, paddingLeft: 0, paddingRight: 0, paddingBottom: 0}}>
        <TextInput
          style={styles.input}
          onChangeText={text => handleProductCost(text, item.id)}
          value={item.productCost}
          placeholder="Cost"
          keyboardType="numeric"
        />
      </View>,
      <View
        style={{padding: 5, paddingLeft: 0, paddingRight: 0, paddingBottom: 0}}>
        <TextInput
          editable={false}
          style={styles.input}
          value={
            item?.totalCost?.toString() === 'NaN'
              ? '-'
              : item.totalCost?.toString()
          }
          placeholder="Total"
        />
      </View>,
      <View style={styles.deleteRow}>
        <TouchableOpacity
          onPress={() => handleRemoveRow(item.id)}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Trash name="trash" color={'#D22B2B'} size={20} />
        </TouchableOpacity>
      </View>,
    ];
  });

  const handleProductName = (text, id, categoryId) => {
    setData(prevData =>
      prevData.map(item =>
        item.id === id ? {...item, name: text, categoryId: categoryId} : item,
      ),
    );
  };

  const handleTotalQty = (text, id, index) => {
    setData(prevData =>
      prevData.map(item =>
        item.id === id
          ? {
              ...item,
              totalQty: text,
              totalCost:
                (parseInt(text) -
                  parseInt(item.damageQty ? item.damageQty : 0)) *
                parseInt(item.productCost),
              index,
            }
          : item,
      ),
    );
  };
  const handleDamageQty = (text, id) => {
    setData(prevData =>
      prevData.map(item =>
        item.id === id
          ? {
              ...item,
              damageQty: text ? text : 0,
              totalCost:
                (parseInt(item.totalQty) - parseInt(text ? text : 0)) *
                parseInt(item.productCost),
            }
          : item,
      ),
    );
  };
  const handleProductCost = (text, id) => {
    setData(prevData =>
      prevData.map(item =>
        item.id === id
          ? {
              ...item,
              productCost: text ? text : 0,
              totalCost:
                (parseInt(item.totalQty) -
                  parseInt(item.damageQty ? item.damageQty : 0)) *
                parseInt(text),
            }
          : item,
      ),
    );
  };
  const handleAddRow = () => {
    const nextId = data.length + 1;
    setData(prevData => [
      ...prevData,
      {id: nextId, name: '', product: '', totalQty: '', damageQty: ''},
    ]);
  };
  const handleRemoveRow = id => {
    setData(prevData => prevData.filter(item => item.id !== id));
  };

  const submitForm = async () => {
    if (dealerId === '') {
      alert('Please select Dealer before Create');
    } else if (data.some(item => item.name === '' || item.totalQty === '')) {
      alert('Please Create a product and quantity');
    } else {
      const userId = await AsyncStorage.getItem('userId');
      Api.post('api/v1/inward/product/billing/create', {
        totalAmount: finalAmount ? finalAmount : 0,
        createdBy: userId,
        productData: data,
        dealerId: dealerId,
        isPaid: false,
      }).then(res => {
        alert('Created');
        props.navigation.navigate('inward_product_billing_list');
      });
    }
  };

  const getDealer = () => {
    Api.get('/api/v1/master/get/dealer').then(res => {
      setDealerData(res?.data?.userData);
    });
  };

  const getProductCategory = () => {
    Api.get('/api/v1/inward/product/category/list').then(res => {
      const data = res?.data?.data;
      setProductDetails(data);
    });
  };

  useEffect(() => {
    if (isFocused) {
      getDealer();
      getProductCategory();
    }
  }, [isFocused]);
  return (
    <View style={styles.container}>
      <KeyboardAvoidingView enabled>
        <View
          style={{
            height: '80%',
            alignItems: 'center',
          }}>
          <View style={styles.editSectionStyle}>
            <Dropdown
              style={styles.button}
              dropdownPosition="vertical"
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={dealerDetails ? dealerDetails : null}
              containerStyle={styles.tt}
              search
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder="Select Dealer"
              searchPlaceholder="Search..."
              value={dealerDropdown}
              onChange={e => {
                setDealerId(e.id);
                setDealerDropdown(e.label);
              }}
            />
            <TouchableOpacity onPress={handleAddRow} style={styles.editButton}>
              <Text style={styles.createButtonText}>Add</Text>
            </TouchableOpacity>
          </View>
          <View style={{width: '95%', flex: 1}}>
            <Table>
              <Row
                data={headers}
                style={{backgroundColor: '#0D59A9'}}
                height={40}
                flexArr={[1.8, 0.8, 0.8, 0.9, 0.8, 0.5]}
                textStyle={{
                  textAlign: 'center',
                  fontSize: 11,
                  color: '#fff',
                  fontWeight: 'bold',
                }}
              />
              <ScrollView showsVerticalScrollIndicator={false}>
                <TableWrapper
                  style={{
                    flexDirection: 'row',
                  }}>
                  <Rows
                    data={
                      billingData?.length > 0 ? billingData : noReportContent
                    }
                    flexArr={
                      billingData?.length > 0
                        ? [1.8, 0.8, 0.9, 0.8, 0.8, 0.5]
                        : [1]
                    }
                    textStyle={{
                      textAlign: 'center',
                      fontSize: 11,
                      height: 40,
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
            height: '20%',
            backgroundColor: '#E5E4E2',
          }}>
          <View style={styles.sectionStyle}>
            <Text style={styles.label}>Total Amount</Text>
            <TextInput
              style={styles.textInputBoxStyleDis}
              placeholder="Enter Amount"
              name="productName"
              value={finalAmount === 'NaN' ? '-' : finalAmount}
              editable={false}
            />
          </View>
          <View style={{width: '100%', alignItems: 'center', marginTop: 10}}>
            <TouchableOpacity style={styles.createButton} onPress={submitForm}>
              <Text style={styles.createButtonText}>Create</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default CreateInwardProductBilling;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  styleText: {fontSize: 12},
  header: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    fontWeight: 'bold',
    marginLeft: 5,
  },
  editSectionStyle: {
    flexDirection: 'row',
    width: '100%',
    borderRadius: 5,
    margin: 10,
    justifyContent: 'space-between',
    padding: 10,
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
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    height: 40,
    borderRadius: 5,
    color: 'black',
    fontSize: 12,
  },
  input1: {
    borderWidth: 1,
    borderColor: '#ccc',
    height: 40,
    // width: 85,
    borderRadius: 5,
    color: 'black',
    fontSize: 12,
  },
  createButton: {
    backgroundColor: '#0D59A9',
    width: '80%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  createSectionStyle: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    marginTop: 100,
    height: '0%',
  },
  sectionStyle: {
    marginTop: 10,
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    width: '100%',
  },
  textInputBoxStyleDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '60%',
    height: 45,
    padding: 10,
    backgroundColor: 'white',
    color: 'black',
    marginRight: 20,
  },
  button: {
    height: 40,
    width: 200,
    backgroundColor: 'white',
    borderRadius: 5,
    paddingLeft: 10,
    color: 'black',
    borderWidth: 1,
    fontSize: 16,
  },
  button1: {
    height: 40,
    borderRadius: 5,
    paddingLeft: 5,
    color: 'black',
    borderWidth: 0.5,
    borderColor: 'gray',
    fontSize: 1,
  },
  placeholderStyle: {
    fontSize: 16,
    color: '#A6A6A6',
  },
  placeholderStyle1: {
    fontSize: 12,
    color: '#A6A6A6',
  },
  selectedTextStyle: {
    fontSize: 16,
    color: 'black',
  },
  selectedTextStyle1: {
    fontSize: 11,
    color: 'black',
  },
  iconStyle: {
    width: 20,
    height: 20,
    marginRight: 20,
  },
  iconStyle1: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 45,
    fontSize: 12,
  },
  deleteRow: {
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    paddingBottom: 0,
    borderRadius: 5,
    borderColor: '#dddddd',
    marginTop: 5,
  },
});
