import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const HOURS = [
  '7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
];

const CLASSES = [
  {
    time: '7:00 AM',
    subject: 'Mathematics',
    teacher: 'Mr. Johnson',
    room: 'Room 101',
    duration: '7:00 - 8:00 AM',
  },
  {
    time: '9:00 AM',
    subject: 'English Literature',
    teacher: 'Ms. Clarke',
    room: 'Room 202',
    duration: '9:00 - 10:00 AM',
  },
  {
    time: '12:00 PM',
    subject: 'Physics',
    teacher: 'Dr. Miller',
    room: 'Room 303',
    duration: '12:00 - 1:00 PM',
  },
  {
    time: '2:00 PM',
    subject: 'History',
    teacher: 'Mr. Lee',
    room: 'Room 404',
    duration: '2:00 - 3:00 PM',
  },
];

const Myclass = () => {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {HOURS.map((hour, index) => {
          const classItem = CLASSES.find((item) => item.time === hour);
          return (
            <View key={index} style={styles.row}>
              <View style={styles.timeColumn}>
                <Text style={styles.timeText}>{hour}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.classColumn}>
                {classItem ? (
                  <View style={styles.classBox}>
                    <View style={styles.classHeader}>
                      <Text style={styles.subject}>{classItem.subject}</Text>
                      <Text style={styles.duration}>{classItem.time}</Text>
                    </View>
                    <View style={styles.classDetails}>
                      <Text style={styles.teacher}>{classItem.teacher}</Text>
                      <Text style={styles.room}>{classItem.room}</Text>
                    </View>
                  </View>
                ) : (
                  <View style={styles.emptySlot}>
                    <Text style={styles.emptyText}>—</Text>
                  </View>
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default Myclass;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: wp('3%'),
    paddingTop: hp('3%'),
  },
  scrollContainer: {
    paddingBottom: hp('6%'),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('1.5%'),
  },
  timeColumn: {
    width: wp('25%'),
    alignItems: 'flex-end',
    paddingRight: wp('3%'),
  },
  timeText: {
    fontSize: hp('1.8%'),
    fontWeight:'bold',
    color: '#555',
  },
  divider: {
    width: 1,
    height: hp('8%'),
    backgroundColor: '#bfcc25',
  },
  classColumn: {
    flex: 1,
    paddingLeft: wp('3%'),
  },
  classBox: {
    backgroundColor: '#bfcc25',
    borderColor: 'white',
    borderWidth: 1.2,
    borderRadius: wp('1.2%'),
    paddingVertical: hp('1.5%'),
    paddingHorizontal: wp('4%'),
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp('0.5%'),
  },
  subject: {
    fontSize: hp('2%'),
    color: 'white',
    fontWeight: '600',
  },
  duration: {
    fontSize: wp('3.3%'),
    color: 'white',
  },
  classDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  teacher: {
    fontSize: wp('3.5%'),
    color: 'white',
  },
  room: {
    fontSize: wp('3.5%'),
    color: 'white',
  },
  emptySlot: {
    height: hp('8%'),
    borderRadius: wp('1.2%'),
    borderWidth: 1,
    borderColor: '#e5e5e5',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#ccc',
    fontSize: wp('4%'),
  },
});
