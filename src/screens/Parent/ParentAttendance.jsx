import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Divider, Button, Avatar } from 'react-native-paper';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Calendar } from 'react-native-calendars';
import { SafeAreaView } from 'react-native-safe-area-context';

const ParentAttendance = () => {
  const [selectedStudent, setSelectedStudent] = useState('Leo');

  const students = [
    { id: 1, name: 'Leo', grade: 'Grade 2', image: 'https://media.istockphoto.com/id/1399611777/photo/portrait-of-a-smiling-little-brown-haired-boy-looking-at-the-camera-happy-kid-with-good.jpg?s=612x612&w=0&k=20&c=qZ63xODwrnc81wKK0dwc3tOEf2lghkQQKmotbF11q7Q=' },
    { id: 2, name: 'Mia', grade: 'Grade K', image: 'https://static.vecteezy.com/system/resources/thumbnails/069/394/382/small/joyful-asian-girl-with-ponytails-laughing-resting-chin-on-hands-white-background-free-photo.jpg' },
    { id: 3, name: 'Baby Alex', grade: 'Nursery', image: 'https://t3.ftcdn.net/jpg/02/84/51/00/360_F_284510053_9EA7vNLlgeZajPOMzaToA8gAOqgDWDtW.jpg' },
  ];

  const markedDates = {
    '2024-05-08': { selected: true, selectedColor: '#FFA500' }, 
    '2024-05-12': { selected: true, selectedColor: '#FF4C4C' }, 
    '2024-05-14': { selected: true, selectedColor: '#FF4C4C' }, 
    '2024-05-23': { selected: true, selectedColor: '#FF4C4C' }, 
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Student Selector */}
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

        {/* Calendar Section - Fixed Height Container */}
        <View style={styles.calendarFixedContainer}>
          <Calendar
            theme={{
              backgroundColor: '#ffffff',
              calendarBackground: '#ffffff',
              todayTextColor: '#bfcc25',
              arrowColor: '#bfcc25',
              monthTextColor: '#111827',
              textDayFontWeight: '500',
              textMonthFontWeight: 'bold',
              textDayHeaderFontWeight: '600',
            }}
            markedDates={markedDates}
          />
        </View>
          
        {/* Legend */}
        <View style={styles.legendRow}>
          <View style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: '#bfcc25' }]} />
            <Text variant="bodySmall" style={styles.legendText}>Attended</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: '#FF4C4C' }]} />
            <Text variant="bodySmall" style={styles.legendText}>Absent</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: '#FFA500' }]} />
            <Text variant="bodySmall" style={styles.legendText}>Late In</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: '#9CA3AF' }]} />
            <Text variant="bodySmall" style={styles.legendText}>Holiday</Text>
          </View>
        </View>

        {/* Updated Statistics Row */}
        {/* <View style={styles.statsFlatRow}>
          <View style={styles.statBox}>
            <Text variant="titleMedium" style={styles.statValue}>22</Text>
            <Text variant="labelSmall" style={styles.statLabel}>Working Days</Text>
          </View>
          
          <Divider style={styles.divider} />
          
          <View style={styles.statBox}>
            <Text variant="titleMedium" style={[styles.statValue, { color: '#bfcc25' }]}>18</Text>
            <Text variant="labelSmall" style={styles.statLabel}>Days Present</Text>
          </View>
          
          <Divider style={styles.divider} />
          
          <View style={styles.statBox}>
            <Text variant="titleMedium" style={[styles.statValue, { color: '#FF4C4C' }]}>04</Text>
            <Text variant="labelSmall" style={styles.statLabel}>Days Absent</Text>
          </View>
        </View> */}

        {/* Two Button Row - Fixed Position */}
        <View style={styles.buttonActionRow}>
          <Button 
            mode="contained" 
            style={[styles.actionButton, { backgroundColor: '#F3F4F6' }]}
            contentStyle={styles.buttonInner}
            labelStyle={[styles.buttonLabel, { color: '#111827' }]}
            icon={({ size, color }) => (
              <MaterialCommunityIcons name="chart-arc" size={20} color="#bfcc25" />
            )}
            onPress={() => console.log('Stats Pressed')}
          >
            92% Total
          </Button>

          {/* <Button 
            mode="contained" 
            style={[styles.actionButton, { backgroundColor: '#bfcc25' }]}
            contentStyle={styles.buttonInner}
            labelStyle={[styles.buttonLabel, { color: 'white' }]}
            icon={({ size, color }) => (
              <Ionicons name="document-text-outline" size={18} color="white" />
            )}
            onPress={() => console.log('Details Pressed')}
          >
            Details
          </Button> */}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingVertical:hp('-10%'),
    paddingHorizontal: wp('4%'),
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
    alignItems: 'center',
  },
  imageCircle: {
    padding: 2,
    marginBottom: 5,
    borderRadius: wp('100%'),
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  activeImageCircle: {
    borderColor: '#bfcc25',
  },
  studentNameText: {
    fontWeight: '700',
    color: '#374151',
    textAlign: 'center',
  },
  calendarFixedContainer: {
    backgroundColor: 'white',
    //height: hp('55%'), 
    paddingBottom:hp('2%'),
    justifyContent: 'center',
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: wp('4%'),
    marginTop:hp('4%'),
    paddingBottom: hp('2%'),
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  legendText: {
    color: '#6B7280',
    fontWeight: '600',
  },
  statsFlatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 4,
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('2%'),
    marginTop: hp('2%'),
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    height: hp('3%'),
    backgroundColor: '#E5E7EB',
  },
  statLabel: {
    color: '#9CA3AF',
    fontWeight: '600',
    fontSize: wp('2.8%'),
    marginTop: 2,
  },
  statValue: {
    fontWeight: '800',
    color: '#111827',
  },
  buttonActionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('3%'),
    marginBottom: hp('4%'),
    gap: wp('3%'),
  },
  actionButton: {
    flex: 1,
    borderRadius: 3,
    elevation: 0,
  },
  buttonInner: {
    height: hp('6%'),
    flexDirection: 'row',
  },
  buttonLabel: {
    fontSize: wp('3.5%'),
    fontWeight: '800',
    textTransform: 'none',
  },
});

export default ParentAttendance;

