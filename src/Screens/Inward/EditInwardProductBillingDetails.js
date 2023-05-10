import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  FlatList,
} from 'react-native';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Trash from 'react-native-vector-icons/FontAwesome';
import {Checkbox} from 'react-native-paper';
import {Dropdown} from 'react-native-element-dropdown';
import {useIsFocused} from '@react-navigation/native';

const EditInwardProductBillingDetails = props => {
  const [billingTableId, setBillingTableId] = useState(
    props.route.params.billing.id,
  );
  const [data, setData] = useState([]);
  const [billStatus, setBillStatus] = useState();
  const [dealerName, setDealerName] = useState('');

  const [productDetails, setProductDetails] = useState([]);

  const isFocused = useIsFocused();

  let valueOfTotalAMount = 0;

  const productCategoryDetails = productDetails?.map(item => ({
    label: item.name,
    value: item.name,
    id: item.id,
  }));

  data.map(list => {
    valueOfTotalAMount = valueOfTotalAMount + list?.totalCost;
  });

  let finalAmount = valueOfTotalAMount.toString();

  const headers = ['Product', 'Qty', 'Damage', 'Cost', 'Total', 'Del'];

  const renderItem = ({item}) => (
    <View style={styles.row}>
      <View
        style={{padding: 5, paddingLeft: 0, paddingRight: 0, paddingBottom: 0}}>
        {/* <TextInput
          style={styles.input1}
          onChangeText={text => handleProductName(text, item.id)}
          value={item.name}
          placeholder="Product"
        />*/}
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
            handleProductName(e.label, item.id);
          }}
        />
      </View>

      <View
        style={{padding: 5, paddingLeft: 0, paddingRight: 0, paddingBottom: 0}}>
        <TextInput
          style={styles.input}
          onChangeText={text => handleTotalQty(text, item.id)}
          value={item.totalQty}
          placeholder="Qty"
          keyboardType="numeric"
        />
      </View>
      <View
        style={{padding: 5, paddingLeft: 0, paddingRight: 0, paddingBottom: 0}}>
        <TextInput
          style={styles.input}
          onChangeText={text => handleDamageQty(text, item.id)}
          value={item.damageQty}
          placeholder="Damage"
          keyboardType="numeric"
        />
      </View>
      <View
        style={{padding: 5, paddingLeft: 0, paddingRight: 0, paddingBottom: 0}}>
        <TextInput
          style={styles.input}
          onChangeText={text => handleProductCost(text, item.id)}
          value={item.productCost}
          placeholder="Cost"
          keyboardType="numeric"
        />
      </View>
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
      </View>
      <View
        style={{
          height: 40,
          alignItems: 'center',
          justifyContent: 'center',
          width: 29,
          borderWidth: 1,
          paddingBottom: 0,
          borderRadius: 5,
          borderColor: '#dddddd',
          marginTop: 5,
        }}>
        <TouchableOpacity
          onPress={() => handleRemoveRow(item.id)}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Trash name="trash" color={'#D22B2B'} size={20} />
        </TouchableOpacity>
      </View>
    </View>
  );

  const handleProductName = (text, id) => {
    setData(prevData =>
      prevData.map(item => (item.id === id ? {...item, name: text} : item)),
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
              productCost: text,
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
    if (finalAmount === 'NaN') {
      alert('Please Remove or Delete Empty Rows ');
    } else if (data.length === 0) {
      alert('Please Add atleast one product');
    } else {
      const userId = await AsyncStorage.getItem('userId');
      Api.put(`/api/v1/inward/product/billing/${billingTableId}`, {
        totalAmount: finalAmount,
        updatedBy: userId,
        productData: data,
        isPaid: billStatus,
      }).then(res => {
        alert('Updated');
        props.navigation.navigate('inward_product_billing_list');
      });
    }
  };

  const getBillingDetails = () => {
    Api.get(`/api/v1/inward/product/billing/${billingTableId}`).then(res => {
      setData(res?.data?.data?.productData);
      setBillStatus(res?.data?.data?.isPaid);
      setDealerName(res?.data?.data?.dealerId?.agencyName);
    });
  };

  const getProductCategory = () => {
    Api.get('/api/v1/inward/product/billing/category/list').then(res => {
      const data = res?.data?.data?.data;
      setProductDetails(data);
    });
  };

  useEffect(() => {
    if (isFocused) {
      getBillingDetails();
      getProductCategory();
    }
  }, [isFocused]);
  return (
    <View style={styles.container}>
      <KeyboardAvoidingView enabled>
        <View
          style={{
            height: '75%',
            alignItems: 'center',
          }}>
          <View style={styles.editSectionStyle}>
            <View style={styles.StyleInput}>
              <TextInput
                style={styles.inputStyle}
                placeholder="Dealer"
                name="name"
                value={dealerName}
                editable={false}
              />
            </View>
            <TouchableOpacity onPress={handleAddRow} style={styles.editButton}>
              <Text style={styles.createButtonText}>Add</Text>
            </TouchableOpacity>
          </View>
          <View style={{justifyContent: 'center', width: '95%', flex: 1}}>
            <Table
              borderStyle={{
                borderWidth: 1,
                borderColor: 'black',
              }}>
              <Row
                data={headers}
                style={{backgroundColor: '#0D59A9'}}
                height={40}
                flexArr={[1.5, 1, 1, 1, 1, 0.5]}
                textStyle={{
                  textAlign: 'center',
                  fontSize: 11,
                  color: '#fff',
                  fontWeight: 'bold',
                }}
              />
            </Table>
            <ScrollView showsVerticalScrollIndicator={false}>
              <FlatList
                style={{height: '30%'}}
                data={data}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
              />
            </ScrollView>
          </View>
        </View>
        <View
          style={{
            height: '25%',
            backgroundColor: '#E5E4E2',
          }}>
          <View style={styles.sectionStyle}>
            <View>
              <Text style={styles.label}>Total Amount</Text>
              <TextInput
                style={styles.textInputBoxStyleDis}
                placeholder="Enter Amount"
                name="productName"
                value={finalAmount === 'NaN' ? '-' : finalAmount}
                editable={false}
              />
            </View>
            <View style={{marginRight: 30}}>
              <Text style={styles.label}>Bill Status</Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <Checkbox
                  status={billStatus ? 'checked' : 'unchecked'}
                  color={'green'}
                  onPress={() => {
                    setBillStatus(!billStatus);
                  }}
                />
                <Text>Paid</Text>
              </View>
            </View>
          </View>
          <View style={{width: '100%', alignItems: 'center', marginTop: 30}}>
            <TouchableOpacity style={styles.createButton} onPress={submitForm}>
              <Text style={styles.createButtonText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default EditInwardProductBillingDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 5,
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    width: '100%',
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
    width: 57,
    borderRadius: 5,
    color: 'black',
    fontSize: 12,
  },
  input1: {
    borderWidth: 1,
    borderColor: '#ccc',
    height: 40,
    width: 85,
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
    // marginTop: 10,
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  sectionStyle: {
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textInputBoxStyleDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    backgroundColor: 'white',
    color: 'black',
    marginRight: 20,
  },
  StyleInput: {
    paddingTop: 3,
    paddingBottom: 0,
    width: 200,
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    height: 40,
    padding: 10,
    flexDirection: 'row',
    color: 'black',
    fontWeight: 'bold',
    backgroundColor: '#dddddd',
  },
  button1: {
    height: 40,
    width: 85,
    backgroundColor: 'white',
    borderRadius: 5,
    paddingLeft: 10,
    color: 'black',
    borderWidth: 0.5,
    borderColor: 'gray',
    fontSize: 1,
  },
  placeholderStyle1: {
    fontSize: 12,
    color: '#A6A6A6',
  },
  selectedTextStyle1: {
    fontSize: 11,
    color: 'black',
  },
  styleText: {fontSize: 12},
});
