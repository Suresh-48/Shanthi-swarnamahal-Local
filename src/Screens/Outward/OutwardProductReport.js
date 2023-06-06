// import React, {useEffect, useState} from 'react';
// import {
//   Modal,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
//   ActivityIndicator,
//   RefreshControl,
// } from 'react-native';
// import IconUser from 'react-native-vector-icons/FontAwesome5';
// import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
// import Api from '../../Api';
// import CancelIcon from 'react-native-vector-icons/Feather';
// import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
// import DateTimePickerModal from 'react-native-modal-datetime-picker';
// import moment from 'moment';
// import IconCalendar from 'react-native-vector-icons/FontAwesome';
// import {Formik} from 'formik';
// import * as yup from 'yup';
// import {HelperText} from 'react-native-paper';

// export default function OutwardProductReport(props) {
//   const [data, setData] = useState([]);
//   const [productId, setProductId] = useState(
//     props?.route?.params.product.productId._id,
//   );
//   const [openModal, setOpenModal] = useState(false);
//   const [filterChange, setFilterChange] = useState(false);
//   const [selectedFromDate, setSelectedFromDate] = useState('');
//   const [isFromDatePickerVisible, setFromDatePickerVisibility] =
//     useState(false);
//   const [selectedToDate, setSelectedToDate] = useState('');
//   const [isToDatePickerVisible, setToDatePickerVisibility] = useState(false);
//   const [filterData, setFilterData] = useState([]);
//   const [searchValue, setSearchValue] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [refreshing, setRefreshing] = useState(false);

//   const header = [
//     'Date',
//     'Product Name',
//     'Sender Name',
//     'Receiver Name',
//     'Outward Product',
//     'Balance Quantity',
//   ];

//   //From Date
//   const showFromDatePicker = () => {
//     setFromDatePickerVisibility(true);
//   };

//   const hideFromDatePicker = () => {
//     setFromDatePickerVisibility(false);
//   };

//   const handleFromDateConfirm = date => {
//     setSelectedFromDate(date);
//     hideFromDatePicker();
//   };

//   //To Date
//   const showToDatePicker = () => {
//     setToDatePickerVisibility(true);
//   };

//   const hideToDatePicker = () => {
//     setToDatePickerVisibility(false);
//   };

//   const handleToDateConfirm = date => {
//     setSelectedToDate(date);
//     hideToDatePicker();
//   };

//   const errorHandlingSchema = yup.object().shape({
//     user: yup
//       .string()
//       .typeError('User is required')
//       .required('User is required'),
//     selectedFromDate: yup.string().required('From date is required'),
//     selectedToDate: yup.string().required('To date is required'),
//   });

//   useEffect(() => {
//     getOutwardData();
//   }, []);

//   const getOutwardData = () => {
//     Api.get(`/api/v1/outward/product/report`, {
//       params: {
//         productId: productId,
//       },
//     }).then(res => {
//       setData(res.data.productData);
//       setFilterData(res.data.productData);
//       setIsLoading(false);
//       setRefreshing(false);
//     });
//   };

//   const searchFilterFunction = text => {
//     const newData = filterData.filter(item => {
//       const itemData = `${item.productId?.productName.toUpperCase()}
//       ${item.date.toUpperCase()}
//       ${item.outwardQty}
//        ${item.balanceQty}
//        ${item.senderName.toUpperCase()}
//          ${item.receiverName.toUpperCase()}
//       `;
//       const textData = text.toUpperCase();

//       return itemData.indexOf(textData) > -1;
//     });
//     setData(newData);
//   };

//   let productData = data?.map(list => {
//     return [
//       moment(list?.date).format('DD MMM YYYY'),
//       list?.productId?.productName,
//       list?.senderName,
//       list?.receiverName,
//       list?.outwardQty,
//       list?.balanceQty,
//     ];
//   });

//   const noReportContent = [['No Products To Display...!']];

//   return (
//     <View style={styles.contentMain}>
//       {isLoading ? (
//         <ActivityIndicator size={38} color={'#0D59A9'} />
//       ) : (
//         <View style={{flex: 1}}>
//           <View style={styles.filterMain}>
//             <View style={styles.topSec}>
//               <IconUser name="search" size={18} color={'#0D59A9'} />
//               <TextInput
//                 placeholder="Search Product..."
//                 onChangeText={values => {
//                   searchFilterFunction(values);
//                   setSearchValue(values);
//                 }}
//                 value={searchValue}
//                 style={styles.textStyle}
//               />
//             </View>
//           </View>
//           <View style={styles.container}>
//             <ScrollView
//               keyboardShouldPersistTaps="handled"
//               refreshControl={
//                 <RefreshControl
//                   refreshing={refreshing}
//                   onRefresh={() => {
//                     setRefreshing(true);
//                     getOutwardData();
//                   }}
//                 />
//               }>
//               <Table borderStyle={{borderWidth: 1, borderColor: 'black'}}>
//                 <Row
//                   data={header}
//                   style={{backgroundColor: '#0D59A9'}}
//                   height={40}
//                   flexArr={[1, 1, 1, 1, 1, 1]}
//                   textStyle={{
//                     textAlign: 'center',
//                     fontSize: 12,
//                     color: '#fff',
//                     fontWeight: 'bold',
//                   }}
//                 />
//                 <TableWrapper
//                   style={{
//                     flexDirection: 'row',
//                   }}>
//                   <Rows
//                     data={
//                       productData.length > 0 ? productData : noReportContent
//                     }
//                     flexArr={[1, 1, 1, 1, 1, 1]}
//                     textStyle={{
//                       textAlign: 'center',
//                       fontSize: 11,
//                       height: 40,
//                       textAlignVertical: 'center',
//                     }}
//                   />
//                 </TableWrapper>
//               </Table>
//             </ScrollView>
//           </View>
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   contentMain: {
//     flex: 1,
//     justifyContent: 'center',
//     backgroundColor: '#fff',
//   },
//   filterMain: {
//     padding: 20,
//     paddingBottom: 10,
//     paddingTop: 10,
//     alignItems: 'center',
//   },
//   container: {flex: 1, padding: 20, paddingTop: 0, backgroundColor: '#fff'},
//   topSec: {
//     backgroundColor: 'white',
//     width: '100%',
//     height: 45,
//     borderRadius: 5,
//     elevation: 8,
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingLeft: 15,
//     margin: 15,
//   },
//   textStyle: {
//     width: '90%',
//     paddingLeft: 15,
//   },
// });

import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {Row, Rows, Table, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import moment from 'moment';

function OutwardProductReport(props) {
  const [productId, setProductId] = useState(props?.route?.params?.state?.id);
  const noReportContent = [['No Reports To Display...!']];

  const [productData, setProductData] = useState([]);
  const header = ['Counter', 'Quantity', 'Date'];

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
            flexArr={[0.7, 1.3, 1, 1]}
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
                flexArr={
                  productDataDetails?.length > 0 ? [0.7, 1.3, 1, 1] : [1]
                }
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
