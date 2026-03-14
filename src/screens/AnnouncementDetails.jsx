import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CoverImage from '../../assets/coverOne.jpg';

const fallbackImage =
  'https://c8.alamy.com/comp/2G5N03D/business-conference-simple-template-invitation-geometric-magazine-conference-or-poster-business-meeting-design-banner-2G5N03D.jpg';

const AnnouncementDetails = ({ route }) => {
  const { announcement } = route.params;
  const imageUrl = announcement.image ? announcement.image : fallbackImage;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Image
          source={CoverImage}
          style={styles.image}
          resizeMode="cover"
        />
        <Text style={styles.title}>{announcement.title}</Text>
        <Text style={styles.date}>
          {new Date(announcement.postedAt).toLocaleDateString('en-GB', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </Text>
        <Text style={styles.message}>{announcement.message}</Text>
      </ScrollView>
    </View>
  );
};

export default AnnouncementDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  content: {
    paddingBottom: hp('5%'),
  },
  image: {
    width: wp('100%'),
    height: hp('25%'),
    objectFit:'cover',
    borderRadius: hp('0%'),
    marginBottom: hp('2%'),
  },
  title: {
    fontSize: wp('5%'),
    fontWeight: '800',
    color: '#111827',
    marginBottom: hp('2%'),
    paddingHorizontal:wp('3%')
  },
  date: {
    fontSize: hp('1.9%'),
    color: '#6b7280',
    marginBottom: hp('2.5%'),
    paddingHorizontal:wp('3%')
  },
  message: {
    fontSize: wp('4%'),
    color: '#374151',
    lineHeight: hp('3.2%'),
    paddingHorizontal:wp('3%')
  },
});
