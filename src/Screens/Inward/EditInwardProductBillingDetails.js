import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Checkbox} from 'react-native-paper';
import {Dropdown} from 'react-native-element-dropdown';
import {useIsFocused} from '@react-navigation/native';
import moment from 'moment';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import IconCalendar from 'react-native-vector-icons/FontAwesome';

const EditInwardProductBillingDetails = props => {
  const [billingTableId, setBillingTableId] = useState(
    props.route.params.billing.id,
  );
  const [data, setData] = useState([]);
  const [billStatus, setBillStatus] = useState();
  const [dealerName, setDealerName] = useState('');
  const [productDetails, setProductDetails] = useState([]);
  const [billAmt, setBillAmt] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [rtgsPayment, setrtgsPayment] = useState(false);
  const [cashPayment, setCashPayment] = useState(false);
  const [amountStatus, setAmountStatus] = useState([]);
  const [userRole, setUserRole] = useState('');
  const [updatedData, setUpdatedData] = useState([]);
  const [btnDisable, setBtnDisable] = useState(false);
  const [newDateEdit, setNewDateEdit] = useState('');

  //Date
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    setSelectedDate(date);
    hideDatePicker();
    setNewDateEdit(date);
  };

  const isFocused = useIsFocused();

  const productCategoryDetails = productDetails?.map(item => ({
    label: item.productName,
    value: item.productName,
    id: item.id,
    categoryId: item,
  }));

  let valueOfTotalAmount = 0;

  data.map(list => {
    valueOfTotalAmount =
      valueOfTotalAmount + parseInt(list?.totalCost ? list?.totalCost : '0');
  });
  let finalAmount = valueOfTotalAmount.toString();

  //Find Empty Rows
  let findTotalQtyEmpty = '';
  let findNameEmpty = '';

  data.find(list => {
    findTotalQtyEmpty = list.totalQty === '';
    findNameEmpty = list.name === '';
  });

  const noReportContent = [['No Reports To Display...!']];

  const headers = ['Product', 'Qty', 'Damage', 'Cost', 'Total'];

  let newlyAddedAmount = finalAmount - parseInt(amountStatus?.billAmount);

  let billingData = data?.map((item, index) => {
    return [
      <View
        style={{
          padding: 5,
          paddingLeft: 0,
          paddingRight: 0,
          paddingBottom: 0,
        }}>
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
        style={{
          padding: 5,
          paddingLeft: 0,
          paddingRight: 0,
          paddingBottom: 0,
        }}>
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
      <View
        style={{
          padding: 5,
          paddingLeft: 0,
          paddingRight: 0,
          paddingBottom: 0,
        }}>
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
      <View
        style={{
          padding: 5,
          paddingLeft: 0,
          paddingRight: 0,
          paddingBottom: 0,
        }}>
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
      <View
        style={{
          padding: 5,
          paddingLeft: 0,
          paddingRight: 0,
          paddingBottom: 0,
        }}>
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
      // <View
      //   style={{
      //     height: 40,
      //     alignItems: 'center',
      //     justifyContent: 'center',
      //     borderWidth: 1,
      //     paddingBottom: 0,
      //     borderRadius: 5,
      //     borderColor: '#dddddd',
      //     marginTop: 5,
      //   }}>
      //   <TouchableOpacity
      //     onPress={() => handleRemoveRow(item.id)}
      //     style={{
      //       alignItems: 'center',
      //       justifyContent: 'center',
      //     }}>
      //     <Trash name="trash" color={'#D22B2B'} size={20} />
      //   </TouchableOpacity>
      // </View>,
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
    const isItemData = updatedData.find(item => item.id === id);
    const isGetData = data.find(item => item.id === id);
    const convertNumber = isItemData?.totalQty ? isItemData?.totalQty : '0';
    const convertNull = text ? parseInt(text) : 0;

    setBtnDisable(
      parseInt(convertNumber) !== convertNull ||
        parseInt(isItemData?.damageQty) !== parseInt(isGetData?.damageQty) ||
        parseInt(isItemData?.productCost ? isItemData?.productCost : '0') !==
          parseInt(isGetData?.productCost ? isItemData?.productCost : '0')
        ? true
        : false,
    );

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
    const isItemData = updatedData.find(item => item.id === id);
    const isGetData = data.find(item => item.id === id);
    const convertNumber = isItemData?.damageQty ? isItemData?.damageQty : '0';
    const convertNull = text ? parseInt(text) : 0;

    setBtnDisable(
      parseInt(convertNumber) !== convertNull ||
        parseInt(isItemData?.totalQty) !== parseInt(isGetData?.totalQty) ||
        parseInt(isItemData?.productCost ? isItemData?.productCost : '0') !==
          parseInt(isGetData?.productCost ? isItemData?.productCost : '0')
        ? true
        : false,
    );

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
    const isItemData = updatedData.find(item => item.id === id);
    const isGetData = data.find(item => item.id === id);
    const convertNumber = isItemData?.productCost
      ? isItemData?.productCost
      : '0';
    const convertNull = text ? parseInt(text) : 0;

    setBtnDisable(
      parseInt(convertNumber) !== convertNull ||
        parseInt(isItemData?.totalQty) !== parseInt(isGetData?.totalQty) ||
        parseInt(isItemData?.damageQty) !== parseInt(isGetData?.damageQty)
        ? true
        : false,
    );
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
    if (findTotalQtyEmpty === true || findNameEmpty === true) {
      alert('Empty Rows are not Creatable in Billing ');
    } else if (data.length === 0) {
      alert('Please Add atleast one product');
    } else if (billAmt === '' || (billAmt && (rtgsPayment || cashPayment))) {
      if (
        newlyAddedAmount
          ? parseInt(billAmt) > newlyAddedAmount
          : amountStatus?.balanceAmount === 'NaN'
          ? parseInt(billAmt) > finalAmount
          : parseInt(billAmt) > parseInt(amountStatus?.balanceAmount)
      ) {
        alert('Bill Amount Not Exceed Of Balance Amount');
      } else {
        const userId = await AsyncStorage.getItem('userId');
        Api.put(`/api/v1/inward/product/billing/${billingTableId}`, {
          totalAmount: finalAmount,
          updatedBy: userId,
          productData: data,
          dealerName: dealerName,
          billAmount: billAmt ? billAmt : '0',
          paymentType: cashPayment === true ? 'cash' : 'rtgs',
          billDate: selectedDate
            ? selectedDate
            : moment(Date.now()).format('DD MMM YYYY'),
          paidAmount:
            amountStatus?.billAmount === 'NaN' ? 0 : amountStatus?.billAmount,
        }).then(res => {
          alert('Updated');
          props.navigation.navigate('inward_product_billing_list');
        });
      }
    } else {
      alert('Please select Payment type RTGS or Cash');
    }
  };

  const getBillingDetails = () => {
    Api.get(`/api/v1/inward/product/billing/${billingTableId}`).then(res => {
      setAmountStatus(res?.data?.data);
      setData(res?.data?.data?.productData);
      setUpdatedData(res?.data?.data?.productData);
      setBillStatus(res?.data?.data?.isPaid);
      setDealerName(res?.data?.data?.dealerName);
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
      getBillingDetails();
      getProductCategory();
    }
  }, [isFocused]);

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
  }, []);

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView enabled>
        <View
          style={{
            height: userRole === 'super_admin' ? '71%' : '78%',
            alignItems: 'center',
          }}>
          <View style={styles.editSectionStyle}>
            <View style={styles.StyleInput}>
              <TextInput
                style={styles.agencyInputStyle}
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
          <View style={{width: '95%', flex: 1}}>
            <Table style={{height: '100%'}}>
              <Row
                data={headers}
                style={{backgroundColor: '#0D59A9'}}
                height={40}
                flexArr={[1.8, 0.8, 0.9, 0.8, 0.8]}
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
                      billingData?.length > 0 ? [1.8, 0.8, 0.9, 0.8, 0.8] : [1]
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
            height: userRole === 'super_admin' ? '29%' : '32%',
            backgroundColor: '#dddddd',
          }}>
          <ScrollView contentContainerStyle={{flexGrow: 1}}>
            <View
              style={{
                height: userRole === 'super_admin' ? '10%' : '10%',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                elevation: 2,
                backgroundColor: '#fff',
                borderTopWidth: 0.5,
              }}>
              <Text style={{fontWeight: 'bold'}}>Total Amount </Text>
              <Text>: {finalAmount === 'NaN' ? '-' : finalAmount}</Text>
            </View>
            {userRole === 'super_admin' ? (
              <View style={{height: '65%'}}>
                <View
                  style={{
                    flexDirection: 'column',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                    height: '50%',
                  }}>
                  <View
                    style={{
                      height: '21%',
                      flexDirection: 'row',
                      justifyContent: 'space-around',
                      width: '100%',
                    }}>
                    <View style={{flexDirection: 'row'}}>
                      <Text style={{color: 'green', fontWeight: 'bold'}}>
                        Paid Amount{' '}
                      </Text>
                      <Text>
                        :{' '}
                        {amountStatus?.billAmount === 'NaN'
                          ? 0
                          : amountStatus?.billAmount}
                      </Text>
                    </View>
                    <View style={{flexDirection: 'row'}}>
                      <Text style={{color: 'red', fontWeight: 'bold'}}>
                        Balance Amount{' '}
                      </Text>
                      <Text>
                        :{' '}
                        {newlyAddedAmount
                          ? newlyAddedAmount
                          : amountStatus?.balanceAmount === 'NaN'
                          ? finalAmount
                          : amountStatus?.balanceAmount}
                      </Text>
                    </View>
                  </View>

                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-around',
                      height: '29%',
                      width: '100%',
                    }}>
                    <View style={{width: '40%'}}>
                      <Text style={styles.label}> Bill Amount</Text>
                      <TextInput
                        style={styles.textInputBoxStyleDis}
                        placeholder="Enter Amount"
                        name="amount"
                        onChangeText={text => {
                          // Remove commas and dots from the input
                          const cleanedText = text.replace(/[,\.]/g, '');
                          setBillAmt(cleanedText);
                          if (text === '') {
                            setrtgsPayment(false);
                            setCashPayment(false);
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
                            minimumDate={
                              userRole === 'super_admin' ? null : Date.now()
                            }
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-evenly',
                    height: '50%',
                    paddingTop: 25,
                    // backgroundColor: 'red',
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
                  newDateEdit || billAmt || btnDisable
                    ? styles.createButton
                    : styles.createButton1,
                  {
                    marginTop: userRole === 'super_admin' ? 0 : 20,
                    marginBottom: userRole === 'super_admin' ? 20 : 30,
                  },
                ]}
                onPress={submitForm}
                disabled={newDateEdit || billAmt || btnDisable ? false : true}>
                <Text style={styles.createButtonText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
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
  createButton1: {
    backgroundColor: 'gray',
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
  agencyInputStyle: {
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
    borderRadius: 5,
    paddingLeft: 5,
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
  inputSearchStyle: {
    height: 45,
    fontSize: 12,
  },
  iconStyle1: {
    width: 20,
    height: 20,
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
