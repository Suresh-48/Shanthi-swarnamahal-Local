
import React, {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import CreateTechnician from './Technician/CreateTechnician';

export default function Home() {
  const [open, setOpen] = useState(false);

  
  return (
    <View style={styles.Homecontainer}>
      <Text>dineshhhhhhhhhh</Text>
      {/* <Drawer
        open={open}
        onClose={() => setOpen(false)}
        pageHeight={800}
        scrimStyles={{position: 'absolute'}}
        drawerContent={<sideBarContent />}
        animationTime={250}
        width={200}>
         
          <AppbarContent/>
          <CreateTechnician/>
        </Drawer> */}
    </View>
  );
}

const styles = StyleSheet.create({
  Homecontainer: {
    justifyContent: 'center',
    flex: 1,
    width: '100%',
    backgroundColor: 'white',
  },
});
