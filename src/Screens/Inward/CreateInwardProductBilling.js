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
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import moment from 'moment-timezone';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {Checkbox} from 'react-native-paper';

const CreateInwardProductBilling = props => {
  const [data, setData] = useState([]);
  const [dealerDropdown, setDealerDropdown] = useState('');
  const [dealerData, setDealerData] = useState([]);
  const [dealerId, setDealerId] = useState('');
  const [productDetails, setProductDetails] = useState([]);
  const [billAmt, setBillAmt] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [rtgsPayment, setrtgsPayment] = useState(false);
  const [cashPayment, setCashPayment] = useState(false);
  const [dealerName, setDealerName] = useState('');
  const [userRole, setUserRole] = useState('');

  const phoneRegExp =
    /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

  //Date
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    const datas = moment(date).format('DD MMM YYYY');
    setSelectedDate(datas);
    hideDatePicker();
  };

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

  let valueOfTotalAmount = 0;

  data?.map(list => {
    valueOfTotalAmount = valueOfTotalAmount + list?.totalCost;
  });

  let finalAmount = valueOfTotalAmount.toString();

  const headers = ['Product', 'Qty', 'Damage', 'Cost', 'Total', 'Del'];

  let billingData = data?.map((item, index) => {
    return [
      <View style={{padding: 0, paddingTop: 5}}>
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

      <View style={{padding: 0, paddingTop: 5}}>
        <TextInput
          style={styles.input}
          onChangeText={text => {
            // Remove commas and dots from the input
            const cleanedText = text.replace(/[,\.]/g, '');
            handleTotalQty(cleanedText, item.id);
          }}
          value={item.totalQty}
          placeholder="Qty"
          keyboardType="numeric"
        />
      </View>,
      <View style={{padding: 0, paddingTop: 5}}>
        <TextInput
          style={styles.input}
          onChangeText={text => {
            // Remove commas and dots from the input
            const cleanedText = text.replace(/[,\.]/g, '');

            const getData = data.filter(list => list.id === item.id);
            const convertTotalQtyInt = parseInt(getData[0].totalQty);
            const convertCleanedTextQtyInt = parseInt(cleanedText);
            const rowId = getData[0].id;
            if (
              cleanedText === '' ||
              convertCleanedTextQtyInt <= convertTotalQtyInt
            ) {
              handleDamageQty(cleanedText, item.id);
            } else {
              alert('Damage is Greater than Quantity!');
            }
          }}
          value={item.damageQty}
          placeholder="Damage"
          keyboardType="numeric"
        />
      </View>,
      <View style={{padding: 0, paddingTop: 5}}>
        <TextInput
          style={styles.input}
          onChangeText={text => {
            // Remove commas and dots from the input
            const cleanedText = text.replace(/[,\.]/g, '');
            handleProductCost(cleanedText, item.id);
          }}
          value={item.productCost}
          placeholder="Cost"
          keyboardType="numeric"
        />
      </View>,
      <View style={{padding: 0, paddingTop: 5}}>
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
    const nextId = data?.length + 1;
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
    } else if (data.length === 0) {
      alert('Please Create a product and quantity');
    } else if (data.some(item => item.name === '' || item.totalQty === '')) {
      alert('Please Create a product and quantity');
    } else if (billAmt === '' || (billAmt && (rtgsPayment || cashPayment))) {
      if (parseInt(billAmt) > parseInt(finalAmount)) {
        alert('Bill Amount Not Exceed Of Total Amount');
      } else {
        const userId = await AsyncStorage.getItem('userId');
        Api.post('api/v1/inward/product/billing/create', {
          totalAmount: finalAmount ? finalAmount : 0,
          createdBy: userId,
          productData: data,
          dealerId: dealerId,
          dealerName: dealerName,
          paymentType: cashPayment === true ? 'cash' : 'rtgs',
          billAmount: billAmt,
          billDate: selectedDate
            ? selectedDate
            : moment(Date.now()).format('DD MMM YYYY'),
        }).then(res => {
          alert('Created');
          props.navigation.navigate('inward_product_billing_list');
        });
      }
    } else {
      alert('Please select Payment type RTGS or Cash');
    }
  };

  const getDealer = () => {
    Api.get('/api/v1/master/get/dealer').then(res => {
      const data = res?.data?.userData;
      const hoardingDealers = data.filter(
        item => item.category === 'Complementary Dealer',
      );
      setDealerData(hoardingDealers);
    });
  };

  const getProductCategory = () => {
    Api.get('/api/v1/inward/product/category/list').then(res => {
      const data = res?.data?.data;
      setProductDetails(data);
    });
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const userRole = await AsyncStorage.getItem('role');
        setUserRole(userRole);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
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
            height: userRole === 'super_admin' ? '73%' : '80%',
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
                setDealerName(e.value);
                setDealerId(e.id);
                setDealerDropdown(e.label);
              }}
            />
            <TouchableOpacity onPress={handleAddRow} style={styles.editButton}>
              <Text style={styles.createButtonText}>Add</Text>
            </TouchableOpacity>
          </View>
          <View style={{width: '95%', flex: 1}}>
            <Table style={{height: '100%'}}>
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
            height: userRole === 'super_admin' ? '27%' : '30%',
            backgroundColor: '#dddddd',
          }}>
          <ScrollView>
            <View
              style={{
                height: userRole === 'super_admin' ? '10%' : '20%',
                backgroundColor: '#fff',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                elevation: 2,
                borderTopWidth: 0.5,
              }}>
              <Text style={{fontWeight: 'bold'}}>Total Amount : </Text>
              <Text> {finalAmount === 'NaN' ? '-' : finalAmount}</Text>
            </View>
            {userRole === 'super_admin' ? (
              <View style={{height: '65%'}}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    paddingTop: 15,
                    height: '50%',
                  }}>
                  <View style={{width: '50%'}}>
                    <Text style={styles.label}> Bill Amount</Text>
                    <TextInput
                      style={styles.textInputBoxStyleDis}
                      placeholder="Enter Amount"
                      name="amount"
                      onChangeText={e => {
                        const formattedText = e.replace(/[,\.-]/g, '');
                        if (!formattedText.startsWith('0')) {
                          setBillAmt(formattedText);
                          if (e === '') {
                            setrtgsPayment(false);
                            setCashPayment(false);
                          }
                        }
                      }}
                      value={billAmt}
                      keyboardType="numeric"
                    />
                  </View>
                  <View>
                    <Text style={styles.label}>Bill Date</Text>
                    <View style={styles.SectionStyle}>
                      <TouchableOpacity
                        style={styles.inputStyle}
                        onPress={showDatePicker}>
                        <IconCalendar
                          name="calendar"
                          size={22}
                          color="#0D59A9"
                        />
                        <Text
                          style={{
                            paddingLeft: 10,
                            color: 'black',
                            fontSize: 15,
                          }}>
                          {` ${
                            selectedDate
                              ? moment(selectedDate).format('DD MMM YYYY')
                              : moment(Date.now()).format('DD MMM YYYY')
                          }`}
                        </Text>
                        <DateTimePickerModal
                          isVisible={isDatePickerVisible}
                          mode="date"
                          onConfirm={handleDateConfirm}
                          onCancel={hideDatePicker}
                          maximumDate={Date.now()}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-evenly',
                    paddingTop: 10,
                    height: '50%',
                  }}>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Text>RTGS Payment</Text>
                    <Checkbox
                      status={rtgsPayment ? 'checked' : 'unchecked'}
                      color={'green'}
                      onPress={() => {
                        setrtgsPayment(!rtgsPayment);
                        setCashPayment(rtgsPayment ? true : false);
                      }}
                      disabled={billAmt ? false : true}
                    />
                  </View>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Text>Cash Payment</Text>
                    <Checkbox
                      status={cashPayment ? 'checked' : 'unchecked'}
                      color={'green'}
                      onPress={() => {
                        setCashPayment(!cashPayment);
                        setrtgsPayment(cashPayment ? true : false);
                      }}
                      disabled={billAmt ? false : true}
                    />
                  </View>
                </View>
              </View>
            ) : null}
            <View
              style={{
                width: '100%',
                alignItems: 'center',
                height: userRole === 'super_admin' ? '25%' : '80%',
              }}>
              <TouchableOpacity
                style={[
                  styles.createButton,
                  {
                    marginTop: userRole === 'super_admin' ? 0 : 20,
                    marginBottom: userRole === 'super_admin' ? 20 : 30,
                  },
                ]}
                onPress={submitForm}>
                <Text style={styles.createButtonText}>Create</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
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
  createButton: {
    backgroundColor: '#0D59A9',
    width: '80%',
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
  SectionStyle: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 5,
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
});
