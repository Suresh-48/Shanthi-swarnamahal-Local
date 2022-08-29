import React, {useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
} from 'react-native';
import CancelIcon from 'react-native-vector-icons/Feather';

export default function HomeScreen({navigation}) {
  const [openModal, setOpenModal] = useState(false);

  return (
    <View style={styles.mainView}>
      <View style={styles.mainViewSec}>
        <View style={styles.pageContent}>
          <View style={styles.cardMainView}>
            <TouchableOpacity
              style={styles.cardButton}
              onPress={() => navigation.navigate('employee_list')}>
              <Image
                source={require('../../Images/EmployeesImg.png')}
                style={styles.imageStyleOne}
              />
              <Text style={styles.text}>Employees</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.cardMainView}>
            <TouchableOpacity
              style={styles.cardButton}
              onPress={() => navigation.navigate('technician_list')}>
              <Image
                source={require('../../Images/TechnicianImg.png')}
                style={styles.imageStyleTwo}
              />
              <Text style={styles.text}>Technicians</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.pageCenter}>
          <View style={styles.cardMainView}>
            <TouchableOpacity
              style={styles.cardButton}
              onPress={() => setOpenModal(true)}>
              <Image
                source={require('../../Images/ProductImg.png')}
                style={styles.imageStyleThree}
              />
              <Text style={styles.text}>Products</Text>
            </TouchableOpacity>
          </View>
        </View>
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
                onPress={() => navigation.navigate('product_inward_list')}>
                <Text style={styles.createButtonText}>Inward</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalButtonOne}>
              <TouchableOpacity
                style={[styles.button, styles.modalCloseButton]}
                onPress={() => setOpenModal(false)}>
                <Text style={styles.createButtonText}> Outward</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    backgroundColor: 'white',
  },
  cardMainView: {
    backgroundColor: 'white',
    width: 150,
    height: 150,
    alignSelf: 'center',
    elevation: 7,
    borderRadius: 10,
  },
  cardButton: {
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageContent: {
    flexDirection: 'row',
    width: '100%',
    height: 210,
    justifyContent: 'space-between',
    alignContent: 'center',
    alignSelf: 'center',
    padding: 18,
  },
  imageStyleOne: {
    width: 100,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  imageStyleTwo: {
    width: 50,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  imageStyleThree: {
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  text: {
    color: 'black',
    padding: 5,
    fontSize: 20,
    fontWeight: 'bold',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },

  mainViewSec: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignContent: 'center',
    alignSelf: 'center',
  },
  pageCenter: {
    flexDirection: 'row',
    width: '100%',
    height: 250,
    padding: 15,
    paddingTop: 0,
  },
  modalView: {
    width: 250,
    height: 200,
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
    backgroundColor: '#dfe0e2',
  },
  iconMainStyle: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    paddingRight: 10,
  },
  iconStyle: {
    backgroundColor: 'gray',
    borderRadius: 100,
    color: 'white',
  },
  modalButtonOne: {
    paddingTop: 10,
    paddingBottom: 10,
  },
  modalCloseButton: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0D59A9',
    width: 200,
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  button: {
    borderRadius: 5,
    padding: 10,
    elevation: 2,
  },
});