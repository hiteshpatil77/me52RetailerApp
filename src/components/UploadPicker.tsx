// UploadPicker.js
import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Text, StyleSheet, Alert, Platform } from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import ImagePicker from 'react-native-image-crop-picker';
import Video from 'react-native-video';
import { labelStyle } from '../styles/styles';
import { useTheme } from '../theme/ThemeProvider';
import AddIcon from "../assets/add.svg"
import CrossIcon from "../assets/cross.svg"

interface UploadPickerProps {
  width?: number
  height?: number,
  imageOrVideo?: "image" | "video"
  label?: string,
  onChangeText: (file: any) => void,
  value: any,
  readonly?: boolean
}

const UploadPicker = ({width, height, imageOrVideo, label, onChangeText, value, readonly}: UploadPickerProps) => {
  const [media, setMedia] = useState<any>(null);
  const { colors } = useTheme()

  const handlePick = () => {
    Alert.alert(
      'Upload',
      'Choose an option',
      [
        imageOrVideo === "image" ? { text: 'Take Photo', onPress: pickPhotoFromCamera } :
        { text: 'Record Video', onPress: recordVideoFromCamera },
        { text: 'Choose from Gallery', onPress: pickFromGallery },
        { text: 'Cancel', style: 'cancel'  },
      ]
    );
  };

  const pickPhotoFromCamera = () => {
    ImagePicker.openCamera({
      cropping: true,
      mediaType: 'photo',
    })
      .then((file: any) => {
        setMedia({
          type: file.mime,
          uri: file.path,
        });
        onChangeText(file)
      })
      .catch(e => {
        if (e.code !== 'E_PICKER_CANCELLED') {
          Alert.alert('Error', e.message);
        }
      });
  };

  const recordVideoFromCamera = () => {
    launchCamera(
      {
        mediaType: 'video',
        saveToPhotos: true,
      },
      response => {
        if (response.didCancel) return;
        if (response.errorCode) {
          Alert.alert('Error', response.errorMessage);
          return;
        }
        if(response && response.assets){
            // setMedia({
            //   type: response.assets[0].type,
            //   uri: response.assets[0].uri,
            // });
            onChangeText(response.assets[0])
        }
      }
    );
  };

  const pickFromGallery = () => {
    ImagePicker.openPicker({
      cropping: true,
      mediaType: imageOrVideo === "image" ? "photo" : "video",
    })
      .then(file => {
        // setMedia({
        //   type: file.mime,
        //   uri: file.path,
        // });
        onChangeText(file)
      })
      .catch(e => {
        if (e.code !== 'E_PICKER_CANCELLED') {
          Alert.alert('Error', e.message);
        }
      });
  };

  const clearMedia = () => {
    onChangeText(null);
  };

  // console.log("Value in upload picker is here ", value, " local state ", media, " label ", label)
  
  return (
    <View>  
      {label && <Text style={[labelStyle, { color: colors.text, flexWrap: 'wrap'}]}>{label}</Text>}
      <View style={[styles.container, {width: width, height: height}]}>
        {value ? (
          <View style={styles.previewWrapper}>
            {(typeof value === "string" && value.indexOf(".mp4") !== -1) || (typeof value === "object" && value.mime.startsWith('video')) ? (
              <Video
                source={{ uri: value.path != undefined ? value.path : value }}
                style={styles.media}
                resizeMode="cover"
                controls
                paused
              />
            ) : (
              <Image
                source={{ uri: value.path != undefined ? value.path : value }}
                style={styles.media}
              />
            )}
            {!readonly && <TouchableOpacity style={styles.crossButton} onPress={clearMedia}>
              {/* <Text style={styles.crossText}>✕</Text> */}
              <CrossIcon/>
            </TouchableOpacity>}
          </View>
        ) : (
          <TouchableOpacity style={styles.plusContainer} onPress={handlePick}>
            {/* <Text style={styles.plus}>＋</Text> */}
            <AddIcon/>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 100,
    height: 100,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#ccc',
    borderRadius: 8,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewWrapper: {
    width: '100%',
    height: '100%',
  },
  media: {
    width: '100%',
    height: '100%',
    borderRadius: 8
  },
  plusContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plus: {
    fontSize: 50,
    color: '#888',
  },
  crossButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    // backgroundColor: 'rgba(0,0,0,0.6)',
    // borderRadius: 12,
    padding: 4,
  },
  crossText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 16,
  },
});

export default UploadPicker;
