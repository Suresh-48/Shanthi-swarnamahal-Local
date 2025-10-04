import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
} from 'react-native';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';
import {Dropdown} from 'react-native-element-dropdown';
import Trash from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';
import moment from 'moment';

function CreateOutwardProduct(props) {
  const [data, setData] = useState([]);
  const [userId, setUserId] = useState('');
  const [productDetails, setProductDetails] = useState([]);
  const [givenByData, setGivenByData] = useState([]);
  const [openModel, setOpenModel] = useState(false);
  const [categoryName, setCategoryName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [employeeData, setEmployeeData] = useState([]);

  const staticData = [{givenByName: 'Create New Name'}];

  const concatData = staticData.concat(givenByData);

  const categoryData = concatData?.map(item => ({
    label: item?.givenByName,
    value: item?.givenByName,
    item: item,
    bold: item?.givenByName === 'Create New Name',
  }));

  const renderDropdownItem = item => {
    return (
      <View
        style={{
          backgroundColor: item.bold ? '#dddddd' : '#fff',
          justifyContent: item.bold ? 'center' : 'flex-start',
          alignItems: item.bold ? 'center' : 'flex-start',
        }}>
        <Text
          style={{
            fontWeight: item.bold ? 'bold' : 'normal',
            padding: item.bold ? 15 : 20,
            paddingBottom: 10,
            fontSize: 14,
          }}>
          {item.label}
        </Text>
      </View>
    );
  };

  const countNumber = [
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    '11',
    '12',
    '13',
    '14',
    '15',
    '16',
    '17',
    '18',
    '19',
    '20',
  ];

  const countOptions = countNumber.map(count => ({
    label: count,
    value: count,
  }));

  const noReportContent = [['No Reports To Display...!']];

  const headers = ['Product', 'Qty', 'Counter', 'Given By', 'Del'];

  const productCategoryDetails = productDetails?.map(item => ({
    label: item.productName,
    value: item.productName,
    id: item.id,
    productId: item?.id,
  }));

  const isFocused = useIsFocused();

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
          containerStyle={styles.containerStyle}
          data={productCategoryDetails ? productCategoryDetails : null}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder="Select Product"
          searchPlaceholder="Search..."
          value={item.name}
          onChange={e => {
            handleProductName(e?.label, item?.id, e?.productId);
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
        <Dropdown
          style={styles.button1}
          dropdownPosition="vertical"
          placeholderStyle={styles.placeholderStyle2}
          selectedTextStyle={styles.selectedTextStyle1}
          itemTextStyle={styles.styleText}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle1}
          containerStyle={styles.containerStyle1}
          data={countOptions ? countOptions : null}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder="Counter"
          searchPlaceholder="Search"
          value={item.counter}
          onChange={e => {
            handleCounter(e.value, item.id);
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
        {/* <TextInput
          style={styles.input}
          onChangeText={text => handleGivenBy(text, item.id)}
          value={item.givenBy}
          placeholder="Given By"
        /> */}
        <Dropdown
          style={styles.button1}
          dropdownPosition="vertical"
          placeholderStyle={styles.placeholderStyle1}
          selectedTextStyle={styles.selectedTextStyle1}
          itemTextStyle={styles.styleText}
          inputSearchStyle={styles.inputSearchStyle1}
          containerStyle={styles.containerStyle2}
          iconStyle={styles.iconStyle1}
          data={categoryData ? categoryData : null}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder="Given By"
          searchPlaceholder="Search..."
          value={item.givenBy}
          renderItem={renderDropdownItem}
          onChange={e => {
            if (e.value === 'Create New Name') {
              setOpenModel(true);
            } else {
              handleGivenBy(e.value, item.id);
            }
          }}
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

  const handleProductName = (text, id, productId) => {
    setData(prevData =>
      prevData.map(item =>
        item.id === id
          ? {
              ...item,
              name: text,
              productId: productId,
            }
          : item,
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
              index,
            }
          : item,
      ),
    );
  };
  const handleCounter = (text, id, index) => {
    setData(prevData =>
      prevData.map(item =>
        item.id === id
          ? {
              ...item,
              counter: text,
              index,
            }
          : item,
      ),
    );
  };

  const handleGivenBy = (text, id, index) => {
    setData(prevData =>
      prevData.map(item =>
        item.id === id
          ? {
              ...item,
              givenBy: text,
              index,
            }
          : item,
      ),
    );
  };

  const postDate = moment(Date.now()).format('DD MMM YYYY');

  const handleAddRow = () => {
    const nextId = data.length + 1;
    setData(prevData => [
      ...prevData,
      {
        id: nextId,
        name: '',
        totalQty: '',
        counter: '',
        productId: '',
        date: postDate,
        userId: userId,
        givenBy: '',
      },
    ]);
  };

  const handleRemoveRow = id => {
    setData(prevData => prevData.filter(item => item.id !== id));
  };

  const getProductDetails = () => {
    Api.get('/api/v1/inward/product/category/list').then(res => {
      const productData = res?.data?.data;
      setProductDetails(productData);
    });
  };

  const handleSubmit = () => {
    if (data.length === 0) {
      alert('Please Enter atleast a product');
    } else if (
      data.some(
        item => item.name === '' || item.totalQty === '' || item.counter === '',
      )
    ) {
      alert('All fields are required');
    } else {
      setIsLoading(true);
      Api.post('/api/v1/outward/product/create', {
        productData: data,
      }).then(res => {
        if (res?.status === 208) {
          setIsLoading(false);
          alert(res?.data?.message);
        } else {
          setIsLoading(false);
          alert('Created');
          Api.get('/api/v1/outward/product/list', {
            params: {
              limit: 10,
            },
          }).then(res => {
            props.navigation.navigate('product_outward_list', {
              isCreated: true,
            });
          });
        }
      });
    }
  };

  const submitGivenByName = () => {
    Api.post('/api/v1/outward/product/given/by/name', {
      givenByName: categoryName,
    }).then(res => {
      getAllGivenByName();
      setOpenModel(false);
      alert(res?.data?.status);
      setCategoryName('');
    });
  };

  const getAllGivenByName = () => {
    Api.get('/api/v1/outward/product/given/by/name').then(res => {
      const data = res?.data?.data?.data || [];
      setGivenByData(data);
      setCategoryName('');
    });
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const userId = await AsyncStorage.getItem('userId');
        setUserId(userId);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
    if (isFocused) {
      getProductDetails();
      getAllGivenByName();
      getInwardProductData();
    }
  }, [isFocused]);

  const getInwardProductData = () => {
    Api.get('/api/v1/outward/product/list', {
      params: {
        limit: 10,
      },
    }).then(res => {
      const employeeData = res?.data?.data;
      setEmployeeData(employeeData);
    });
  };
  return (
    <View style={styles.container}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View>
          <View style={styles.firstView}>
            <TouchableOpacity onPress={handleAddRow} style={styles.editButton}>
              <Text style={styles.createButtonText}>Add</Text>
            </TouchableOpacity>
            <View style={{paddingBottom: 20, flex: 1}}>
              <Table>
                <Row
                  data={headers}
                  style={{backgroundColor: '#0D59A9'}}
                  height={40}
                  flexArr={[1.5, 0.7, 0.7, 1.5, 0.6]}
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
                          ? [1.5, 0.7, 0.7, 1.5, 0.5]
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
          <View style={styles.secView}>
            <TouchableOpacity
              style={styles.createButton}
              onPress={handleSubmit}>
              <Text style={styles.createButtonText}>Create</Text>
            </TouchableOpacity>
          </View>

          <Modal
            animationType="slide"
            transparent={true}
            visible={openModel}
            onRequestClose={() => {
              setOpenModel(false);
            }}>
            <View style={styles.centeredViewAudio}>
              <View style={styles.modalViewAudio}>
                <Text style={styles.txtLabel}>Category</Text>
                <TextInput
                  style={styles.inputStyleDis}
                  placeholder="Enter New Name"
                  name="createHeader"
                  value={categoryName}
                  onChangeText={e => setCategoryName(e)}
                />
                <View style={styles.modView}>
                  <TouchableOpacity
                    style={styles.modBtn1}
                    onPress={() => {
                      setOpenModel(false);
                      setCategoryName('');
                    }}>
                    <Text style={{color: '#fff', fontWeight: 'bold'}}>
                      Cancel
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.modBtn2}
                    onPress={() => submitGivenByName()}>
                    <Text style={styles.modTxt}>Create</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        </View>
      )}
    </View>
  );
}

export default CreateOutwardProduct;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  firstView: {
    height: '85%',
    padding: 20,
  },
  secView: {
    height: '15%',
    backgroundColor: '#E5E4E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderStyle2: {
    fontSize: 8,
    color: '#A6A6A6',
  },
  placeholderStyle1: {
    fontSize: 12,
    color: '#A6A6A6',
  },
  selectedTextStyle1: {
    fontSize: 12,
    color: 'black',
  },
  iconStyle1: {
    width: 20,
    height: 20,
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
  styleText: {fontSize: 12},
  inputSearchStyle: {
    height: 45,
    fontSize: 10,
  },
  inputSearchStyle1: {
    height: 45,
    fontSize: 14,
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
    marginBottom: 20,
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    height: 40,
    borderRadius: 5,
    color: 'black',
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
  createButton: {
    backgroundColor: '#0D59A9',
    width: '50%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerStyle: {
    borderWidth: 0.5,
    borderColor: 'black',
    borderRadius: 5,
    width: 200,
  },
  containerStyle1: {
    borderWidth: 0.5,
    borderColor: 'black',
    borderRadius: 5,
    width: 100,
  },
  containerStyle2: {
    borderWidth: 0.5,
    borderColor: 'black',
    borderRadius: 5,
    width: 200,
    marginLeft: -70,
  },
  modalViewAudio: {
    width: 300,
    // height: 200,
    backgroundColor: 'white',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: '#dfe0e2',
    padding: 30,
  },
  centeredViewAudio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
  },
  txtLabel: {
    width: '100%',
    fontWeight: '500',
    fontSize: 15,
    paddingBottom: 5,
    color: '#0D59A9',
  },
  inputStyleDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    backgroundColor: '#dddddd',
    color: 'black',
  },
  modView: {
    width: '100%',
    height: 40,
    marginTop: 20,
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modBtn1: {
    width: 100,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    borderRadius: 5,
    marginRight: 10,
  },
  modBtn2: {
    width: 100,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0D59A9',
    borderRadius: 5,
  },
  modTxt: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
