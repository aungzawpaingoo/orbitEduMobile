import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Provider } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

const ClassSchedule = () => {
  const [activeDay, setActiveDay] = useState('Mon');
  const [selectedKid, setSelectedKid] = useState('Leo');

  const kids = [
    { id: '1', name: 'Leo', grade: 'Grade 2', image: 'https://media.istockphoto.com/id/1399611777/photo/portrait-of-a-smiling-little-brown-haired-boy-looking-at-the-camera-happy-kid-with-good.jpg?s=612x612&w=0&k=20&c=qZ63xODwrnc81wKK0dwc3tOEf2lghkQQKmotbF11q7Q=' },
    { id: '2', name: 'Mia', grade: 'Grade K', image: 'https://static.vecteezy.com/system/resources/thumbnails/069/394/382/small/joyful-asian-girl-with-ponytails-laughing-resting-chin-on-hands-white-background-free-photo.jpg' },
    { id: '3', name: 'Baby Alex', grade: 'Nursery', image: 'https://t3.ftcdn.net/jpg/02/84/51/00/360_F_284510053_9EA7vNLlgeZajPOMzaToA8gAOqgDWDtW.jpg' },
  ];

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const scheduleData = {
    'Mon': [
      { id: '1', subject: 'Mathematics', teacher: 'Dr. Sarah Wilson', room: 'Lab 101', time: '08:30 AM - 09:30 AM' },
      { id: '2', subject: 'Physics', teacher: 'Prof. James Bond', room: 'Hall B', time: '10:00 AM - 11:30 AM' },
    ],
    'Tue': [{ id: '3', subject: 'Chemistry', teacher: 'Robert Fox', room: 'Lab 03', time: '09:00 AM - 10:30 AM' }],
    'Wed': [{ id: '4', subject: 'English Lit', teacher: 'Emily Blunt', room: 'Room 204', time: '11:00 AM - 12:30 PM' }],
    'Thu': [{ id: '5', subject: 'Biology', teacher: 'Sarah Wilson', room: 'Lab 102', time: '08:00 AM - 09:30 AM' }],
    'Fri': [{ id: '6', subject: 'History', teacher: 'Alice Freeman', room: 'Room 12', time: '01:00 PM - 02:30 PM' }],
    'Sat': [],
    'Sun': [],
  };


  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <View style={styles.subjectBox}>
        <Text style={styles.subjectInitial}>{item.subject.charAt(0)}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.subject}</Text>
        <Text style={styles.content}>{item.teacher}  •  {item.room}</Text>
        <View style={styles.timeRow}>
          <Ionicons name="time-outline" size={wp('3.5%')} color="#64748B" />
          <Text style={styles.timeText}>{item.time}</Text>
        </View>
      </View>
      <View style={styles.statusContainer}>
        <View style={[styles.statusDot, { backgroundColor: '#bfcc25' }]} />
        <Text style={styles.statusText}>Active</Text>
      </View>
    </View>
  );

  const renderHoliday = () => (
    <View style={styles.holidayContainer}>
      <Ionicons name="sunny-outline" size={wp('15%')} color="#bfcc25" />
      <Text style={styles.holidayTitle}>Weekend Holiday</Text>
      <Text style={styles.holidaySub}>Enjoy your day off!</Text>
    </View>
  );

  return (
    <Provider>
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" />

        {/* --- Kid Filter (Top) --- */}
        <View style={styles.kidFilterContainer}>
          {kids.map((kid) => (
            <TouchableOpacity key={kid.id} onPress={() => setSelectedKid(kid.name)} style={styles.kidItem}>
              <View style={[styles.kidImageOutline, selectedKid === kid.name && styles.activeKidOutline]}>
                <Image source={{ uri: kid.image }} style={styles.kidImage} />
              </View>
              <Text style={[styles.kidNameText, selectedKid === kid.name && styles.activeKidName]}>
                {kid.name} - {kid.grade}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* --- 7 Day Selector --- */}
        <View style={styles.dayFilterContainer}>
          {days.map((day) => (
            <TouchableOpacity key={day} onPress={() => setActiveDay(day)} style={styles.dayItem}>
              <View style={[styles.dayOutline, activeDay === day && styles.activeDayOutline]}>
                <Text style={[styles.dayLetter, activeDay === day && styles.activeDayLetter]}>{day}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <FlatList
          data={scheduleData[activeDay]}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={{ flexGrow: 1 }}
          ListEmptyComponent={renderHoliday}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  
  /* Kid Filter */
  kidFilterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: hp('2%'),
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  kidItem: { alignItems: 'center' },
  kidImageOutline: {
    padding: wp('0.5%'),
    borderRadius: wp('10%'),
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  activeKidOutline: { borderColor: '#bfcc25' },
  kidImage: { width: wp('12%'), height: wp('12%'), borderRadius: wp('6%') },
  kidNameText: { fontSize: wp('3%'), color: '#6B7280', marginTop: hp('0.8%'), fontWeight: '600' },
  activeKidName: { color: '#111827', fontWeight: '800' },

  /* Day Selector */
  dayFilterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('2%'),
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dayItem: { alignItems: 'center' },
  dayOutline: {
    width: wp('11%'),
    height: wp('11%'),
    borderRadius: wp('10%'),
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9FAFB'
  },
  activeDayOutline: { borderColor: '#bfcc25', backgroundColor: '#bfcc25' },
  dayLetter: { fontSize: wp('3%'), color: '#6B7280', fontWeight: '700' },
  activeDayLetter: { color: '#FFFFFF' },

  /* List Items */
  itemContainer: { flexDirection: 'row', alignItems: 'center', paddingVertical: hp('2.2%'), paddingHorizontal: wp('5%') },
  subjectBox: { width: wp('12%'), height: wp('12%'), backgroundColor: '#bfcc25', borderRadius: wp('2%'), alignItems: 'center', justifyContent: 'center', marginRight: wp('4%') },
  subjectInitial: { color: 'white', fontSize: wp('5%'), fontWeight: '800' },
  textContainer: { flex: 1 },
  title: { fontWeight: '800', fontSize: wp('4.2%'), color: '#111827' },
  content: { fontSize: wp('3.6%'), color: '#64748B', marginTop: hp('0.2%'), fontWeight: '500' },
  timeRow: { flexDirection: 'row', alignItems: 'center', marginTop: hp('0.5%') },
  timeText: { fontSize: wp('3.4%'), color: '#64748B', marginLeft: wp('1%'), fontWeight: '600' },
  statusContainer: { flexDirection: 'row', alignItems: 'center' },
  statusDot: { width: wp('2%'), height: wp('2%'), borderRadius: wp('1%'), marginRight: wp('1.5%') },
  statusText: { fontSize: wp('3.5%'), fontWeight: '600', color: '#111827' },
  separator: { height: 1, backgroundColor: '#F1F5F9', marginHorizontal: wp('5%') },

  /* Holiday UI */
  holidayContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: hp('10%') },
  holidayTitle: { fontSize: wp('5%'), fontWeight: '900', color: '#111827', marginTop: hp('2%') },
  holidaySub: { fontSize: wp('3.8%'), color: '#9CA3AF', fontWeight: '600', marginTop: hp('0.5%') }
});

export default ClassSchedule;