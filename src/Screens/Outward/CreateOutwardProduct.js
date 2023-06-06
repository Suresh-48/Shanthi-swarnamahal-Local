import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';
import {Dropdown} from 'react-native-element-dropdown';
import Trash from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';
import moment from 'moment';

function CreateOutwardProduct({navigation}) {
  const [data, setData] = useState([]);
  const [userId, setUserId] = useState('');
  const [productDetails, setProductDetails] = useState([]);

  const noReportContent = [['No Reports To Display...!']];

  const headers = ['Product', 'Quantity', 'Counter', 'Given By', 'Remove'];

  const productCategoryDetails = productDetails?.map(item => ({
    label: item?.productCategory?.name,
    value: item?.productCategory?.name,
    id: item?.id,
    productId: item?.id,
    productCategoryId: item?.productCategory?._id,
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
          data={productCategoryDetails ? productCategoryDetails : null}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder="Select Product"
          searchPlaceholder="Search..."
          value={item.name}
          onChange={e => {
            handleProductName(
              e.label,
              item.id,
              e?.productId,
              e?.productCategoryId,
            );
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
          onChangeText={text => handleTotalQty(text, item.id)}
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
          onChangeText={text => handleCounter(text, item.id)}
          value={item.counter}
          placeholder="Counter"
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
          onChangeText={text => handleGivenBy(text, item.id)}
          value={item.givenBy}
          placeholder="Given By"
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

  const handleProductName = (text, id, productId, productCategoryId) => {
    setData(prevData =>
      prevData.map(item =>
        item.id === id
          ? {
              ...item,
              name: text,
              productId: productId,
              productCategoryId: productCategoryId,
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
        productCategoryId: '',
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
    Api.get('/api/v1/outward/product/list').then(res => {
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
      Api.post('/api/v1/outward/product/create', {
        productData: data,
      }).then(res => {
        if (res?.status === 208) {
          alert(res?.data?.message);
        } else {
          alert('Created');
          navigation.navigate('product_outward_list');
        }
      });
    }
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
    }
  }, [isFocused]);

  return (
    <View style={styles.container}>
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
              flexArr={[1.5, 1, 1, 1, 0.8]}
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
                  data={billingData?.length > 0 ? billingData : noReportContent}
                  flexArr={billingData?.length > 0 ? [1.5, 1, 1, 1, 0.8] : [1]}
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
        <TouchableOpacity style={styles.createButton} onPress={handleSubmit}>
          <Text style={styles.createButtonText}>Create</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default CreateOutwardProduct;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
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
});
