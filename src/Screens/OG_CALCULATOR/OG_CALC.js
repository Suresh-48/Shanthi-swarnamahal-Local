import {useIsFocused} from '@react-navigation/native';
import React, {useEffect, useState, useCallback, useMemo, useRef} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import {Row, Rows, Table, TableWrapper} from 'react-native-table-component';
import Trash from 'react-native-vector-icons/FontAwesome';
import BottomSheet, {BottomSheetView} from '@gorhom/bottom-sheet';

function OG_CALC() {
  const [data, setData] = useState([]);
  const [ratePerGram, setRatePerGram] = useState();

  const isFocused = useIsFocused();

  const bottomSheetRef = useRef(null);

  const snapPoints = useMemo(() => [210, 210]);

  // const handleSheetChanges = useCallback(index => {
  //   console.log('handleSheetChanges', index);
  // }, []);

  const headers = ['Weight (gram)', 'Percent (%)', 'Pure (gram)', 'Actions'];
  const noContent = [['No Data!']];

  // Adding Total  Weight
  let addingWeight = 0;

  data?.map(list => {
    const parsedValue = parseFloat(list.isWeight);

    addingWeight = addingWeight + parsedValue;
  });

  // Adding Total  pure
  let addingPure = 0;

  data?.map(list => {
    const parsedValue = parseFloat(list.isPure);

    addingPure = addingPure + parsedValue;
  });

  const totalRate = addingPure * ratePerGram;

  const fixTotalRate = Math.round(totalRate);

  const averageRate = totalRate / addingWeight;

  const fixValue = averageRate ? averageRate.toFixed(2) : 0;

  const isCalcData = data.map((item, index) => {
    return [
      <View style={styles.isTableMain}>
        <View style={styles.isTableView1}>
          <View style={{padding: 0, paddingTop: 5}}>
            <TextInput
              style={[styles.input1, {width: 90}]}
              onChangeText={text => {
                // Remove commas and dots from the input
                const cleanedText = text.replace(/[,]/g, '');
                handleIsWeight(cleanedText, item.id);
              }}
              value={item.isWeight}
              placeholder="Weight"
              keyboardType="numeric"
            />
          </View>
          <Text>x</Text>
          <View style={{padding: 0, paddingTop: 5}}>
            <TextInput
              style={[styles.input1, {width: 90}]}
              onChangeText={text => {
                // Remove commas and dots from the input
                const cleanedText = text.replace(/[,]/g, '');
                const convertPercent = cleanedText / 100;

                handleIsPercentage(convertPercent, item.id);
              }}
              value={item.isPercentage}
              placeholder="Percentage"
              keyboardType="numeric"
            />
          </View>
        </View>
        <View style={styles.isEqualView}>
          <Text> = </Text>
        </View>
        <View style={styles.isTableView2}>
          <View style={{padding: 0, paddingTop: 5}}>
            <TextInput
              style={[styles.input1, {width: 85}]}
              value={item.isPure}
              placeholder="Pure"
              keyboardType="numeric"
              editable={false}
            />
          </View>
          <View style={styles.deleteRow}>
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
      </View>,
    ];
  });

  const handleIsWeight = (text, id) => {
    setData(prevData =>
      prevData.map(item =>
        item.id === id
          ? {
              ...item,
              isWeight: text,
              isPure: (item.isPercentage * text).toFixed(3),
            }
          : item,
      ),
    );
  };

  const handleIsPercentage = (text, id) => {
    setData(prevData =>
      prevData.map(item =>
        item.id === id
          ? {
              ...item,
              isPercentage: text,
              isPure: (item.isWeight * text).toFixed(3),
            }
          : item,
      ),
    );
  };

  const handleAddRow = () => {
    const nextId = data?.length + 1;
    setData(prevData => [
      ...prevData,
      {id: nextId, isWeight: 0, isPercentage: 0, isPure: 0},
    ]);
  };

  const handleRemoveRow = id => {
    setData(prevData => prevData.filter(item => item.id !== id));
  };

  useEffect(() => {
    if (isFocused) {
      setData([]);
      setRatePerGram('');
    }
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      <View style={styles.secView}>
        <View style={styles.isAddBtnView}>
          <View
            style={{
              justifyContent: 'center',
            }}>
            <View
              style={{
                justifyContent: 'center',
              }}>
              <Text style={{fontWeight: '700'}}>Today Pure Rate </Text>
            </View>
            <View>
              <TextInput
                style={[
                  styles.input1,
                  {
                    width: 200,
                    backgroundColor: '#fff',
                    color: 'black',
                    fontWeight: '600',
                  },
                ]}
                onChangeText={text => {
                  // Remove commas and dots from the input
                  const cleanedText = text.replace(/[,]/g, '');
                  setRatePerGram(cleanedText);
                }}
                value={ratePerGram}
                placeholder="Enter Rate"
                keyboardType="numeric"
              />
            </View>
          </View>
          <TouchableOpacity
            style={styles.isAddBtn}
            onPress={() => handleAddRow()}>
            <Text style={styles.isAddTitle}> + Add</Text>
          </TouchableOpacity>
        </View>

        <View style={{height: '85%', paddingBottom: 20}}>
          <Table style={{height: '95%'}}>
            <Row
              data={headers}
              style={{backgroundColor: '#0D59A9'}}
              height={40}
              flexArr={[1, 1, 1, 0.5]}
              textStyle={{
                textAlign: 'center',
                fontSize: 11,
                color: '#fff',
                fontWeight: 'bold',
              }}
            />
            {isCalcData.length !== 0 ? (
              <ScrollView showsVerticalScrollIndicator={false}>
                <TableWrapper
                  style={{
                    flexDirection: 'row',
                  }}>
                  <Rows
                    data={isCalcData}
                    flexArr={[1, 1, 1, 0.5]}
                    textStyle={{
                      textAlign: 'center',
                      fontSize: 11,
                      height: 40,
                      textAlignVertical: 'center',
                    }}
                  />
                </TableWrapper>
              </ScrollView>
            ) : (
              <TableWrapper
                style={{
                  flexDirection: 'row',
                }}>
                <Rows
                  data={noContent}
                  flexArr={[1]}
                  textStyle={{
                    textAlign: 'center',
                    fontSize: 11,
                    height: 40,
                    textAlignVertical: 'center',
                  }}
                />
              </TableWrapper>
            )}
          </Table>
        </View>
      </View>
      <BottomSheet ref={bottomSheetRef} snapPoints={snapPoints}>
        <BottomSheetView style={styles.contentContainer}>
          <View style={styles.thirdView}>
            <View style={styles.isAddView}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  width: '100%',
                  padding: 20,
                  paddingTop: 5,
                  paddingBottom: 0,
                }}>
                <View
                  style={{
                    width: '35%',
                    justifyContent: 'center',
                    alignItems: 'flex-end',
                  }}>
                  <Text style={{fontWeight: '700'}}>Total Pure : </Text>
                </View>
                <View
                  style={{
                    width: '65%',
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                    left: 30,
                  }}>
                  <Text>{addingPure.toFixed(3)}</Text>
                </View>
              </View>
            </View>
            <View style={{borderTopWidth: 1}} />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                width: '100%',
                padding: 20,
              }}>
              <View
                style={{
                  width: '35%',
                  justifyContent: 'center',
                  alignItems: 'flex-end',
                }}>
                <Text style={{fontWeight: '700'}}>Total Rate : </Text>
              </View>
              <View
                style={{
                  width: '65%',
                  justifyContent: 'center',
                  alignItems: 'flex-start',
                  left: 30,
                }}>
                <Text style={{color: 'green'}}>
                  {fixTotalRate ? fixTotalRate : '0'}
                </Text>
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-evenly',
                alignItems: 'center',
                padding: 20,
                paddingLeft: 0,
                paddingTop: 0,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <View>
                  <View
                    style={{
                      padding: 10,
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}>
                    <Text style={{fontWeight: 'bold', color: 'green'}}>
                      {fixTotalRate ? fixTotalRate : 0}
                    </Text>
                    <Text style={{fontSize: 10}}> (Total Rate)</Text>
                  </View>
                  <View style={{borderWidth: 0.2}}></View>
                  <View
                    style={{
                      padding: 10,
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}>
                    <Text style={{fontWeight: 'bold'}}>
                      {addingWeight ? addingWeight.toFixed(2) : 0}
                    </Text>
                    <Text style={{fontSize: 10}}> (Total Weight)</Text>
                  </View>
                </View>
                <View style={{paddingLeft: 20}}>
                  <Text> = </Text>
                </View>
              </View>
              <View
                style={{
                  marginLeft: -10,
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    fontWeight: '800',
                    fontSize: 16,
                    color: '#0D59A9',
                    paddingRight: 10,
                  }}>
                  {fixValue}
                </Text>
                <Text style={{fontSize: 12}}> (Average Rate)</Text>
              </View>
            </View>
          </View>
        </BottomSheetView>
      </BottomSheet>
    </View>
  );
}

export default OG_CALC;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  secView: {
    padding: 20,
    height: '70%',
  },
  isAddBtnView: {
    width: '100%',
    paddingBottom: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  isAddBtn: {
    height: 40,
    backgroundColor: '#0D59A9',
    width: 100,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    top: 10,
  },
  isAddTitle: {
    color: '#fff',
    fontWeight: 'bold',
  },
  isTableMain: {width: '100%', flexDirection: 'row'},
  isTableView1: {
    flexDirection: 'row',
    width: '55%',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  isTableView2: {
    width: '45%',
    justifyContent: 'space-around',
    alignItems: 'center',
    flexDirection: 'row',
  },
  input: {
    height: 40,
    borderRadius: 5,
    color: 'black',
    fontSize: 12,
  },
  input1: {
    borderWidth: 1,
    borderColor: '#ccc',
    height: 40,
    borderRadius: 5,
    color: 'black',
    fontSize: 12,
  },
  isEqualView: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  thirdView: {
    flex: 1,
    width: '100%',
    backgroundColor: '#dddddd',
    borderTopRightRadius: 50,
    borderTopLeftRadius: 50,
  },
  isAddView: {
    padding: 10,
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
    width: 40,
    marginLeft: -15,
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
  },
});
