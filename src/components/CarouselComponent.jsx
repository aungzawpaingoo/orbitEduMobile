import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PagerView from 'react-native-pager-view';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import PropTypes from 'prop-types';

export default function CarouselComponent({ data }) {
  if (!data || data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No items to display</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <PagerView style={styles.pagerView} initialPage={0}>
        {data.map((item, index) => (
          <View key={item.id || index} style={styles.page}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        ))}
      </PagerView>
    </View>
  );
}

CarouselComponent.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      title: PropTypes.string,
      description: PropTypes.string,
    })
  ).isRequired,
};

const styles = StyleSheet.create({
  container: {
    height: hp('30%'),
    width: wp('100%'),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp('0%'),
    backgroundColor:'white'
  },
  pagerView: {
    height: hp('25%'),
    width: wp('90%'),
  },
  page: {
    backgroundColor: '#4a90e2',
    borderRadius: wp('3%'),
    padding: wp('5%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: hp('3%'),
    color: '#fff',
    fontWeight: 'bold',
  },
  description: {
    fontSize: hp('2%'),
    color: '#f0f0f0',
    marginTop: hp('1%'),
    textAlign: 'center',
  },
  emptyContainer: {
    height: hp('30%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: hp('2%'),
    color: 'gray',
  },
});
