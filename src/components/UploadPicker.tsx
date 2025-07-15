// UploadPicker.js
import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Text, StyleSheet, Alert, Platform } from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import ImagePicker from 'react-native-image-crop-picker';
import Video from 'react-native-video';
import { labelStyle } from '../styles/styles';
import { useTheme } from '../theme/ThemeProvider';

interface UploadPickerProps {
  width?: number
  height?: number,
  imageOrVideo?: "image" | "video"
  label?: string
}

const UploadPicker = ({width, height, imageOrVideo, label}: UploadPickerProps) => {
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
            setMedia({
              type: response.assets[0].type,
              uri: response.assets[0].uri,
            });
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
        setMedia({
          type: file.mime,
          uri: file.path,
        });
      })
      .catch(e => {
        if (e.code !== 'E_PICKER_CANCELLED') {
          Alert.alert('Error', e.message);
        }
      });
  };

  const clearMedia = () => {
    setMedia(null);
  };

  return (
    <View style={[styles.container, {width: width, height: height}]}>
      {label && <Text style={[labelStyle, { color: colors.text}]}>{label}</Text>}
      {media ? (
        <View style={styles.previewWrapper}>
          {media.type.startsWith('video') ? (
            <Video
              source={{ uri: media.uri }}
              style={styles.media}
              resizeMode="cover"
              controls
              paused
            />
          ) : (
            <Image
              source={{ uri: media.uri }}
              style={styles.media}
            />
          )}
          <TouchableOpacity style={styles.crossButton} onPress={clearMedia}>
            <Text style={styles.crossText}>✕</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.plusContainer} onPress={handlePick}>
          <Text style={styles.plus}>＋</Text>
        </TouchableOpacity>
      )}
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
    top: 6,
    right: 6,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 12,
    padding: 4,
  },
  crossText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 16,
  },
});

export default UploadPicker;
