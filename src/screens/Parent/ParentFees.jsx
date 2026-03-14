import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, SafeAreaView, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Text, Divider, Avatar } from 'react-native-paper';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Ionicons } from '@expo/vector-icons';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental && UIManager.setLayoutAnimationEnabledExperimental(true);
}

const ParentFees = () => {
  const [selectedStudent, setSelectedStudent] = useState('Leo');
  const [expandedMonth, setExpandedMonth] = useState(null);

  const students = [
    { id: 1, name: 'Leo', grade: 'Grade 2', image: 'https://media.istockphoto.com/id/1399611777/photo/portrait-of-a-smiling-little-brown-haired-boy-looking-at-the-camera-happy-kid-with-good.jpg?s=612x612&w=0&k=20&c=qZ63xODwrnc81wKK0dwc3tOEf2lghkQQKmotbF11q7Q=' },
    { id: 2, name: 'Mia', grade: 'Grade K', image: 'https://static.vecteezy.com/system/resources/thumbnails/069/394/382/small/joyful-asian-girl-with-ponytails-laughing-resting-chin-on-hands-white-background-free-photo.jpg' },
    { id: 3, name: 'Baby Alex', grade: 'Nursery', image: 'https://t3.ftcdn.net/jpg/02/84/51/00/360_F_284510053_9EA7vNLlgeZajPOMzaToA8gAOqgDWDtW.jpg' },
  ];

  const monthlyFee = 400000;
  const formatMMK = (value) => `${value.toLocaleString()} MMK`;

  const nextPayment = {
    month: 'November 2023',
    dueDate: 'Nov 15, 2023',
    amount: monthlyFee,
    status: 'pending'
  };

  const monthlyPayments = [
    {
      id: '1',
      month: 'October 2023',
      shortMonth: 'Oct',
      amount: monthlyFee,
      status: 'paid',
      paidDate: 'Oct 02, 2023',
      method: 'Bank Transfer',
      receipt: 'RCPT1023',
      transactionId: 'TXN123456789',
    },
    {
      id: '2',
      month: 'September 2023',
      shortMonth: 'Sep',
      amount: monthlyFee,
      status: 'paid',
      paidDate: 'Sep 05, 2023',
      method: 'WavePay',
      receipt: 'RCPT0905',
      transactionId: 'TXN987654321',
    },
    {
      id: '3',
      month: 'August 2023',
      shortMonth: 'Aug',
      amount: monthlyFee,
      status: 'paid',
      paidDate: 'Aug 10, 2023',
      method: 'KBZPay',
      receipt: 'RCPT0810',
      transactionId: 'TXN456789123',
    },
    {
      id: '4',
      month: 'July 2023',
      shortMonth: 'Jul',
      amount: monthlyFee,
      status: 'paid',
      paidDate: 'Jul 15, 2023',
      method: 'Cash',
      receipt: 'RCPT0715',
      transactionId: 'TXN789123456',
    },
  ];

  const toggleMonth = (monthId) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedMonth(expandedMonth === monthId ? null : monthId);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.studentRow}>
        {students.map((student) => (
          <TouchableOpacity
            key={student.id}
            onPress={() => setSelectedStudent(student.name)}
            style={styles.studentItem}
          >
            <View style={[
              styles.imageCircle,
              selectedStudent === student.name && styles.activeImageCircle
            ]}>
              <Avatar.Image size={wp('16%')} source={{ uri: student.image }} />
            </View>
            <Text variant="labelSmall" style={styles.studentNameText}>
              {`${student.name} - ${student.grade}`}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.feeHeader}>
          <View style={styles.monthlyFeeCard}>
            <Text style={styles.monthlyFeeLabel}>Monthly Fee</Text>
            <Text style={styles.monthlyFeeAmount}>{formatMMK(monthlyFee)}</Text>
          </View>

          <View style={styles.nextPaymentBadge}>
            <Ionicons name="time-outline" size={16} color="#bfcc25" />
            <Text style={styles.nextPaymentBadgeText}>Due Nov 15, 2023</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Payment History</Text>

        <View style={styles.historyContainer}>
          {monthlyPayments.map((item) => (
            <View key={item.id} style={styles.paymentCard}>
              <TouchableOpacity 
                style={styles.paymentHeader} 
                onPress={() => toggleMonth(item.id)}
                activeOpacity={0.7}
              >
                <View style={styles.paymentLeft}>
                  <View style={styles.monthBox}>
                    <Text style={styles.monthText}>{item.shortMonth}</Text>
                  </View>
                  <View>
                    <Text style={styles.paymentMonth}>{item.month}</Text>
                    <Text style={styles.paymentStatus}>Paid on {item.paidDate}</Text>
                  </View>
                </View>
                <View style={styles.paymentRight}>
                  <Text style={styles.paymentAmount}>Paid</Text>
                  <Ionicons 
                    name={expandedMonth === item.id ? 'chevron-up' : 'chevron-down'} 
                    size={20} 
                    color="#9CA3AF" 
                  />
                </View>
              </TouchableOpacity>

              {expandedMonth === item.id && (
                <View style={styles.paymentDetails}>
                  <Divider style={styles.detailsDivider} />
                  
                  <View style={styles.detailItem}>
                    {/* <View style={styles.detailIcon}>
                      <Ionicons name="card-outline" size={16} color="#bfcc25" />
                    </View> */}
                    <View style={styles.detailContent}>
                      <Text style={styles.detailLabel}>Payment Method</Text>
                      <Text style={styles.detailValue}>{item.method}</Text>
                    </View>
                  </View>

                  <View style={styles.detailItem}>
                    {/* <View style={styles.detailIcon}>
                      <Ionicons name="receipt-outline" size={16} color="#bfcc25" />
                    </View> */}
                    <View style={styles.detailContent}>
                      <Text style={styles.detailLabel}>Receipt Number</Text>
                      <Text style={styles.detailValue}>#{item.receipt}</Text>
                    </View>
                  </View>

                  <View style={styles.detailItem}>
                    {/* <View style={styles.detailIcon}>
                      <Ionicons name="finger-print-outline" size={16} color="#bfcc25" />
                    </View> */}
                    <View style={styles.detailContent}>
                      <Text style={styles.detailLabel}>Transaction ID</Text>
                      <Text style={styles.detailValue}>{item.transactionId}</Text>
                    </View>
                  </View>

                  {/* <TouchableOpacity style={styles.receiptButton}>
                    <Ionicons name="document-text-outline" size={16} color="#bfcc25" />
                    <Text style={styles.receiptButtonText}>View Receipt</Text>
                  </TouchableOpacity> */}
                </View>
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ParentFees;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: wp('4%'),
  },
  scrollContent: {
    paddingBottom: hp('5%'),
  },
  studentRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: hp('2.5%'),
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  studentItem: {
    alignItems: 'center'
  },
  imageCircle: {
    padding: 2,
    marginBottom: 5,
    borderRadius: wp('100%'),
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  activeImageCircle: {
    borderColor: '#bfcc25'
  },
  studentNameText: {
    fontWeight: '700',
    color: '#374151',
    textAlign: 'center',
    fontSize: wp('3.2%'),
  },
  feeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: hp('2%'),
    marginBottom: hp('1%'),
  },
  monthlyFeeCard: {
    backgroundColor: '#FFFFFF',
    paddingVertical: hp('1.5%'),
  },
  monthlyFeeLabel: {
    fontSize: wp('3.2%'),
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 2,
  },
  monthlyFeeAmount: {
    fontSize: wp('5%'),
    fontWeight: '800',
    color: '#111827',
  },
  nextPaymentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFA50010',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#FFA50020',
  },
  nextPaymentBadgeText: {
    fontSize: wp('3%'),
    color: '#bfcc25',
    fontWeight: '600',
    marginLeft: 4,
  },
  sectionTitle: {
    fontSize: wp('4%'),
    fontWeight: '700',
    color: '#374151',
    marginTop: hp('2%'),
    marginBottom: hp('1.5%'),
  },
  historyContainer: {
    backgroundColor: '#FFFFFF',
    gap: hp('1%'),
  },
  paymentCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 4,
  },
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: hp('1.5%'),
  },
  paymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  monthBox: {
    width: wp('13%'),
    height: wp('13%'),
    backgroundColor: '#bfcc25',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp('3%'),
    borderWidth: 1,
    borderColor: '#bfcc25',
  },
  monthText: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: 'white',
  },
  paymentMonth: {
    fontSize: wp('3.8%'),
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  paymentStatus: {
    fontSize: wp('3%'),
    color: '#9CA3AF',
  },
  paymentRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('2%'),
  },
  paymentAmount: {
    fontSize: wp('3.8%'),
    fontWeight: '700',
    color: '#bfcc25',
  },
  paymentDetails: {
    padding: hp('1.5%'),
    paddingTop: 0,
  },
  detailsDivider: {
    backgroundColor: '#F3F4F6',
    marginBottom: hp('1.5%'),
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('1.2%'),
  },
  detailIcon: {
    width: wp('6%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: wp('3.2%'),
    color: '#6B7280',
    fontWeight: '900',
  },
  detailValue: {
    fontSize: wp('3.2%'),
    color: '#111827',
    fontWeight: '600',
  },
  receiptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp('1%'),
    paddingVertical: hp('1%'),
    backgroundColor: '#bfcc2508',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#bfcc2520',
  },
  receiptButtonText: {
    marginLeft: wp('2%'),
    color: '#bfcc25',
    fontSize: wp('3.2%'),
    fontWeight: '600',
  },
});