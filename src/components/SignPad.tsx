import React, { useRef, useState } from 'react';
import { View, StyleSheet, Alert, Text, Image, TouchableOpacity, Modal } from 'react-native';
import SignatureScreen from 'react-native-signature-canvas';
import { Button } from './Button';
import { useTheme } from '../theme/ThemeProvider';

interface SignPadProps {
    label?: string,
    value?: any,
    onChangeText?: (value: any) => void
    error?: string,
    readonly?: boolean
}

const SignPad = ({label, value, onChangeText, error, readonly}: SignPadProps) => {
    const signatureRef = useRef(null);
    const [modalVisible, setModalVisible] = useState(false);
    const { colors, theme } = useTheme()
  
    const handleOK = (signatureData: any) => {
      onChangeText?.(signatureData); // base64 string
      setModalVisible(false);
    };
  
    const handleEmpty = () => {
      Alert.alert('Please sign before pressing OK.');
    };
  
    const openSignaturePad = () => {
      setModalVisible(true);
    };
  
    const clearSignature = () => {
      onChangeText?.(null);
    };

//   const handleUpload = async () => {
//     if (!signatureData) {
//       Alert.alert('Error', 'No signature to upload');
//       return;
//     }

//     setUploading(true);

//     try {
//       const blob = await (await fetch(signatureData)).blob();
//       const formData = new FormData();
//       formData.append('file', {
//         uri: signatureData,
//         name: 'signature.png',
//         type: 'image/png',
//       });

//       await axios.post(uploadUrl, formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       });

//       Alert.alert('Success', 'Signature uploaded!');
//       setSignatureData(null);
//     } catch (error) {
//       Alert.alert('Upload Failed', error.message);
//     } finally {
//       setUploading(false);
//     }
//   };

  return (
    <View style={styles.container}>
        {label && <Text style={[{color: colors.text}, styles.label]}>{label}</Text>}
      <Button title="Add Signature" onPress={openSignaturePad} variant='outline' disabled={readonly} />

      {value && (
        <>
          <Text style={[styles.label, {color: colors.text}]}>Preview:</Text>
          <Image
            source={{ uri: value }}
            style={styles.signaturePreview}
            resizeMode="contain"
          />
          <TouchableOpacity onPress={clearSignature} style={styles.clearButton}>
            <Text style={styles.clearText}>Clear Signature</Text>
          </TouchableOpacity>
        </>
      )}

      <Modal visible={modalVisible} animationType="slide">
        <SignatureScreen
          ref={signatureRef}
          onOK={handleOK}
          onEmpty={handleEmpty}
          autoClear={true}
          descriptionText="Sign here"
          webStyle={padStyle}
        />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        // padding: 20,
        // flex: 1,
        // backgroundColor: '#fff',
      },
      signaturePreview: {
        width: '100%',
        height: 200,
        marginTop: 20,
        borderWidth: 1,
        borderColor: '#ccc',
      },
      label: {
        marginBottom: 6,
        fontWeight: '600',
        fontSize: 15,
      },
      clearButton: {
        marginTop: 10,
        padding: 10,
        backgroundColor: '#f44336',
        alignItems: 'center',
        borderRadius: 6,
      },
      clearText: {
        color: '#fff',
        fontWeight: '600',
      },
})

const padStyle = `
  .m-signature-pad {
    box-shadow: none;
    border: none;
    height: 85vh
  }
  .m-signature-pad--footer {
    display: flex;
    justify-content: space-between;
    padding: 10px;
  }
  .button {
    background-color: #4CAF50;
    color: white;
    border: none;
    padding: 8px 16px;
    text-align: center;
    text-decoration: none;
    font-size: 16px;
    margin: 2px;
    border-radius: 4px;
  }
  .m-signature-pad--footer .button.clear {
    border: 5px solid #FFC107
    background-color: none; /* red for clear */
  }

  .m-signature-pad--footer .button.save {
    background-color: #FFC107; /* blue for save */
  }
`;

export default SignPad;
