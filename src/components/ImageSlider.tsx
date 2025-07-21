import React, {useState} from 'react';
import {Dimensions, Image, StyleSheet, View} from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import {Card} from './Card';

const {width} = Dimensions.get('window');
const sliderWidth = width - 32;
const sliderHeight = 220;
const images = [
  { uri: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&h=450' }, // Nature Landscape
  { uri: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&h=450' }, // Tech Workspace
  { uri: 'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?w=800&h=450' }, // Cityscape at Night
];

export const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  return (
    <Card style={styles.card}>
      <View style={styles.carouselWrap}>
        <Carousel
          width={sliderWidth}
          height={sliderHeight}
          data={images}
          style={{alignSelf: 'center'}}
          loop
          autoPlay
          autoPlayInterval={3500}
          onSnapToItem={setCurrentIndex}
          renderItem={({item}) => (
            <View style={styles.imageWrapper}>
              <Image source={item} style={styles.image} />
            </View>
          )}
        />
        {/* <View style={styles.dotsRow}>
          {images.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, currentIndex === i && styles.dotActive]}
            />
          ))}
        </View> */}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 16,
    padding: 0,
    backgroundColor: 'transparent',
    elevation: 0,
    shadowOpacity: 0,
  },
  carouselWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  imageWrapper: {
    borderRadius: 18,
    overflow: 'hidden',
    // borderWidth: 1,
    // borderColor: '#FFC107',
    backgroundColor: 'transparent',
    elevation: 1,
  },
  image: {
    width: sliderWidth,
    height: sliderHeight,
    borderRadius: 18,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFC10755',
    marginHorizontal: 6,
  },
  dotActive: {
    backgroundColor: '#FFC107',
    width: 18,
    height: 12,
    borderRadius: 6,
  },
});
