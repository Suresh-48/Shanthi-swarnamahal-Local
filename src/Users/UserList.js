import React, {useState} from 'react';
import {
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  Image,
  Modal,
  Pressable,
} from 'react-native';
import {Appbar, Card} from 'react-native-paper';
import CancelIcon from 'react-native-vector-icons/Feather';

export default function UserList() {
  const [openModal, setOpenModal] = useState(false);

  let arrayCard = [1, 2, 3, 4];
  arrayCard.push(arrayCard);

  return (
    <View style={{flex: 1}}>
      {/* <Appbar.Header style={{backgroundColor: '#0D59A9'}}>
        <Appbar.BackAction onPress={() => {}} />
        <Appbar.Content
          style={{flex: 1, display: 'flex', justifyContent: 'center'}}
          title="Users List"
        />
      </Appbar.Header> */}
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={{paddingBottom: 20}}>
          <KeyboardAvoidingView enabled>
            <View style={styles.editSectionStyle}>
              <TouchableOpacity
                onPress={() => setOpenModal(true)}
                style={styles.editButton}>
                <Text style={styles.createButtonText}>Create</Text>
              </TouchableOpacity>
            </View>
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
                            Dhuruvan Raj
                          </Text>
                          <Text
                            style={styles.technicianDetails}
                            numberOfLines={1}>
                            9876543210
                          </Text>
                          <Text
                            style={styles.technicianDetails}
                            numberOfLines={1}>
                            Electrician
                          </Text>
                          <Text
                            style={styles.technicianDetails}
                            numberOfLines={1}>
                            5 year Experiance
                          </Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  </Card>
                ))
              : null}
          </KeyboardAvoidingView>
        </View>
        <Modal
          animationType="slide"
          transparent={true}
          visible={openModal}
          onRequestClose={() => setOpenModal(false)}>
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <View style={styles.iconMainStyle}>
                <CancelIcon
                  name="x-circle"
                  size={30}
                  style={styles.iconStyle}
                  onPress={() => setOpenModal(false)}
                />
              </View>
              <View style={styles.modalButtonOne}>
                <TouchableOpacity
                  style={[styles.button, styles.modalCloseButton]}
                  onPress={() => setOpenModal(false)}>
                  <Text style={styles.createButtonText}>
                    Create Super Admin
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={styles.modalButtonOne}>
                <TouchableOpacity
                  style={[styles.button, styles.modalCloseButton]}
                  onPress={() => setOpenModal(false)}>
                  <Text style={styles.createButtonText}>Create Admin</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.modalButtonOne}>
                <TouchableOpacity
                  style={[styles.button, styles.modalCloseButton]}
                  onPress={() => setOpenModal(false)}>
                  <Text style={styles.createButtonText}>Create Employee</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  editSectionStyle: {
    width: '70%',
    borderRadius: 10,
    padding: 15,
    paddingTop: 10,
    justifyContent: 'center',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  editButton: {
    backgroundColor: '#0D59A9',
    width: 150,
    height: 40,
    borderRadius: 35,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  technicianCard: {
    borderRadius: 10,
    elevation: 10,
    width: '90%',
    height: 150,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  technicianCardTouchable: {
    height: 150,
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
    height: '100%',
    width: '100%',
    borderRadius: 10,
  },
  cardRight: {
    paddingLeft: 15,
    width: '50%',
    overflow: 'hidden',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  technicianDetails: {
    paddingTop: 0,
    paddingBottom: 10,
    width: '100%',
    fontSize: 15,
    color: 'black',
  },
  imageStyle: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    width: 170,
    height: '97%',
  },
  empName: {
    flexDirection: 'row',
    width: '100%',
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    paddingLeft: 30,
  },
  empText: {
    fontWeight: 'bold',
    fontSize: 15,
    color: 'black',
  },
  empNameText: {
    fontSize: 15,
    paddingLeft: 9,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    width: 250,
    height: 250,
    backgroundColor: 'white',
    borderRadius: 20,
    paddingTop: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalCloseButton: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0D59A9',
    width: 200,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  modalButtonOne: {
    paddingTop: 10,
    paddingBottom: 10,
  },
  iconStyle: {
    backgroundColor: 'gray',
    borderRadius: 100,
    color: 'white',
  },
  iconMainStyle: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    paddingRight: 10,
  },
});
