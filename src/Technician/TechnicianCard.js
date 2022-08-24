import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  ImageBackground,
  ScrollView,
  KeyboardAvoidingView,
} from 'react-native';
import {Appbar, Card} from 'react-native-paper';

export default function TechnicianCard() {
  let arrayCard = [1, 2, 3, 4];
  arrayCard.push(arrayCard);

  return (
    <View style={{flex: 1}}>
      {/* <Appbar.Header style={{backgroundColor: '#0D59A9'}}>
        <Appbar.BackAction onPress={() => {}} />
        <Appbar.Content
          style={{flex: 1, display: 'flex', justifyContent: 'center'}}
          title="Technician Details"
        />
      </Appbar.Header> */}
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={{paddingBottom: 20}}>
          <KeyboardAvoidingView enabled>
            {arrayCard.length > 0
              ? arrayCard.map(list => (
                  <Card style={styles.technicianCard}>
                    <TouchableOpacity style={styles.technicianCardTouchable}>
                      <View style={styles.cardMain}>
                        <View style={styles.imageStyle}>
                          <Image
                            style={styles.cardImage}
                            source={require('../Images/demo.png')}
                          />
                        </View>
                        <View style={styles.cardRight}> 
                          <Text
                            style={styles.technicianDetails}
                            numberOfLines={1}>
                            Sarath Kumar
                          </Text>
                          <Text
                            style={styles.technicianDetails}
                            numberOfLines={1}>
                            Electrician
                          </Text>
                          <Text
                            style={styles.technicianDetails}
                            numberOfLines={1}>
                            9876543210
                          </Text> 
                          <Text
                            style={styles.technicianDetails}
                            numberOfLines={1}>
                            Remarks
                          </Text>
                        </View>
                      </View>
                      <View style={styles.empName}>
                        <Text style={styles.empText}>Employee Name : </Text>
                        <Text style={styles.empNameText}>Yashik Amir</Text>
                      </View>
                    </TouchableOpacity>
                  </Card>
                ))
              : null}
          </KeyboardAvoidingView>
        </View>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  technicianCard: {
    borderRadius: 10,
    elevation: 10,
    width: '90%',
    height:200,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  technicianCardTouchable: {
    height: 190,
    borderRadius: 10,
    width: '90%',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardImage: {
    height: 156,
    width: 170,
    borderRadius: 10,
  },
  cardRight: {
    paddingLeft: 20,
    width: '50%',
    overflow: 'hidden',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  technicianDetails: {
    paddingTop: 9,
    paddingBottom: 8,
    width: '100%',
    fontSize: 15,
    color:"black"
  },
  imageStyle: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  empName: {
    flexDirection: 'row',
    width: '100%',
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    paddingLeft:55,
    paddingTop:7    
  },
  empText: {
    fontWeight: 'bold',
    fontSize: 15,
    color: 'black',
  },
  empNameText: {
    fontSize: 15,
    paddingLeft: 17,
    color:"black"
  },
});
