import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import FingerprintScanner from 'react-native-fingerprint-scanner';

const Fingerprint = () => {
  const [isFingerprintAvailable, setIsFingerprintAvailable] = useState(false);

  useEffect(() => {
    checkFingerprintAvailability();
    return () => {
      FingerprintScanner.release();
      console.log("FingerprintScanner......",FingerprintScanner.release());
    };
  }, []);

  const checkFingerprintAvailability = async () => {
    try {
      const isAvailable = await FingerprintScanner.isSensorAvailable();
      console.log("isAvailable.....",isAvailable)
      setIsFingerprintAvailable(isAvailable);
    } catch (error) {
      console.log(error);
    }
  };

  const authenticateFingerprint = async () => {
    try {
      await FingerprintScanner.authenticate({
        description: 'Scan your fingerprint to proceed.',
      });
      console.log('Fingerprint authenticated successfully!',FingerprintScanner);
      // Handle successful authentication here
    } catch (error) {
      console.log("Error",error);
    }
  };

  return (
    <View>
      {isFingerprintAvailable ? (
        <TouchableOpacity onPress={authenticateFingerprint}>
          <Text>Authenticate with Fingerprint</Text>
        </TouchableOpacity>
      ) : (
        <Text>Fingerprint authentication not available.</Text>
      )}
    </View>
  );
};

export default Fingerprint;
