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

export default function TechnicianCard({navigation}) {
  let arrayCard = [1, 2, 3, 4];
  arrayCard.push(arrayCard);

  return (
    <View style={{flex: 1}}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={{paddingBottom: 20}}>
          <KeyboardAvoidingView enabled>
            <View style={styles.editSectionStyle}>
              <TouchableOpacity
                onPress={() => navigation.navigate("create_technician")}
                style={styles.editButton}>
                <Text style={styles.createButtonText}>Create</Text>
              </TouchableOpacity>
            </View>
            {arrayCard.length > 0
              ? arrayCard.map(list => (
                  <Card style={styles.technicianCard} >
                    <TouchableOpacity style={styles.technicianCardTouchable} onPress={()=>navigation.navigate("edit_technician")}>
                      <View style={styles.cardMain}>
                        <View style={styles.imageStyle}>
                          <Image
                            style={styles.cardImage}
                            source={require('../../Images/demo.png')}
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
    height: 190,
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
    height: 158,
    width: 170,
    borderRadius: 5,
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
    color: 'black',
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
    paddingLeft: 55,
    paddingTop: 3,
  },
  empText: {
    fontWeight: 'bold',
    fontSize: 15,
    color: 'black',
  },
  empNameText: {
    fontSize: 15,
    paddingLeft: 17,
    color: 'black',
  },
  editSectionStyle: {
    width: '70%',
    borderRadius: 10,
    padding: 19,
    paddingBottom:2,
    paddingTop: 10,
    justifyContent: 'center',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  editButton: {
    backgroundColor: '#0D59A9',
    width: 150,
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
});
