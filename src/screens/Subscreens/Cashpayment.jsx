import React from 'react'
import { View, Image, StyleSheet } from 'react-native'
import { Text, Button } from 'react-native-paper'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'

const Cashpayment = () => {
  return (
    <View style={styles.container}>

      <View style={styles.topSection}>
        <View style={styles.iconCircle}>
          <Image source={require('../../../assets/icon.png')} style={styles.icon} />
        </View>

        <Text style={styles.success}>Successful</Text>
        <Text style={styles.amount}>1,000.00 Ks</Text>
      </View>

      <View style={styles.detailSection}>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Transaction ID</Text>
          <Text style={styles.value}>219491711</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Date & Time</Text>
          <Text style={styles.value}>01 December 2025 @ 10:24 PM</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Amount</Text>
          <Text style={styles.value}>1,000.00 Ks</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Transaction Fee</Text>
          <Text style={styles.value}>0.00 Ks</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Total Amount</Text>
          <Text style={styles.value}>1,000.00 Ks</Text>
        </View>

        <Image source={require('../../../assets/icon.png')} style={styles.seal} />
      </View>

      <Button mode="contained" style={styles.homeBtn}>
        Back to home
      </Button>
    </View>
  )
}

export default Cashpayment

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    paddingTop: hp('5%')
  },
  topSection: {
    alignItems: 'center',
    marginBottom: hp('3%'),
  },
  iconCircle: {
    width: wp('35%'),
    height: wp('35%'),
    borderRadius: wp('17.5%'),
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center'
  },
  icon: {
    width: wp('26%'),
    height: wp('26%'),
    resizeMode: 'contain',
    marginBottom: hp('0%')

  },
  success: {
    fontSize: hp('3%'),
    fontWeight: '700',
    marginTop: hp('2%'),
    color: 'black'
  },
  amount: {
    fontSize: hp('4.5%'),
    fontWeight: '800',
    marginTop: hp('1%'),
    color: 'black'
  },
  detailSection: {
    width: wp('90%'),
    paddingVertical: hp('2%'),
    marginTop: hp('1%'),
    position: 'relative'
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: hp('1%')
  },
  label: {
    fontSize: wp('4%'),
    color: '#555'
  },
  value: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: 'black'
  },
  seal: {
    position: 'absolute',
    width: wp('45%'),
    height: wp('45%'),
    right: 0,
    bottom: 0,
    opacity: 0.15,
    resizeMode: 'contain'
  },
  homeBtn: {
    width: wp('90%'),
    backgroundColor: '#bfcc25',
    marginTop: hp('12%'),
    paddingVertical: hp('1%'),
    borderRadius: 1.5
  }
})
