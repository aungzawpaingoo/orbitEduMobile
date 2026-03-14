import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { Text, Divider, Button, Avatar, Portal, Dialog, TextInput } from 'react-native-paper';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Ionicons } from '@expo/vector-icons';
import { Dropdown } from 'react-native-element-dropdown';

const ParentLeave = () => {
  const [selectedStudent, setSelectedStudent] = useState('Leo');
  const [visible, setVisible] = useState(false);
  const [leaveType, setLeaveType] = useState(null);

  const students = [
    { id: 1, name: 'Leo', grade: 'Grade 2', image: 'https://media.istockphoto.com/id/1399611777/photo/portrait-of-a-smiling-little-brown-haired-boy-looking-at-the-camera-happy-kid-with-good.jpg?s=612x612&w=0&k=20&c=qZ63xODwrnc81wKK0dwc3tOEf2lghkQQKmotbF11q7Q=' },
    { id: 2, name: 'Mia', grade: 'Grade K', image: 'https://static.vecteezy.com/system/resources/thumbnails/069/394/382/small/joyful-asian-girl-with-ponytails-laughing-resting-chin-on-hands-white-background-free-photo.jpg' },
    { id: 3, name: 'Baby Alex', grade: 'Nursery', image: 'https://t3.ftcdn.net/jpg/02/84/51/00/360_F_284510053_9EA7vNLlgeZajPOMzaToA8gAOqgDWDtW.jpg' },
  ];

  const leaveTypes = [
    { label: 'Sick Leave', value: 'sick' },
    { label: 'Casual Leave', value: 'casual' },
    { label: 'Family Function', value: 'family' },
    { label: 'Emergency', value: 'emergency' },
  ];

  const getStudentLeaveData = (studentName) => {
    const data = {
      'Leo': {
        totalDays: 22,
        presentDays: 18,
        absentDays: 4,
        takenLeave: 4,
        history: [
          { id: '1', date: 'Oct 12, 2023', reason: 'Fever', days: 2 },
          { id: '2', date: 'Sep 05, 2023', reason: 'Family Event', days: 1 },
          { id: '3', date: 'Aug 20, 2023', reason: 'Medical Checkup', days: 1 },
        ]
      },
      'Mia': {
        totalDays: 22,
        presentDays: 20,
        absentDays: 2,
        takenLeave: 2,
        history: [
          { id: '1', date: 'Oct 10, 2023', reason: 'Cold', days: 1 },
          { id: '2', date: 'Sep 15, 2023', reason: 'Doctor Appointment', days: 1 },
        ]
      },
      'Baby Alex': {
        totalDays: 22,
        presentDays: 15,
        absentDays: 7,
        takenLeave: 7,
        history: [
          { id: '1', date: 'Oct 15, 2023', reason: 'Sick', days: 2 },
          { id: '2', date: 'Sep 25, 2023', reason: 'Family Trip', days: 3 },
          { id: '3', date: 'Sep 10, 2023', reason: 'Vaccination', days: 1 },
          { id: '4', date: 'Aug 28, 2023', reason: 'Not Feeling Well', days: 1 },
        ]
      }
    };
    return data[studentName] || data['Leo'];
  };

  const studentData = getStudentLeaveData(selectedStudent);

  const showDialog = () => setVisible(true);
  const hideDialog = () => setVisible(false);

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

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Button 
          mode="contained" 
          icon="calendar-plus"
          onPress={showDialog}
          style={styles.applyButton}
          contentStyle={styles.applyButtonContent}
          labelStyle={styles.applyButtonLabel}
        >
          Apply Leave for {selectedStudent}
        </Button>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{studentData.totalDays}</Text>
            <Text style={styles.statLabel}>School Days</Text>
          </View>
          
          <View style={styles.statDivider} />
          
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: '#bfcc25' }]}>{studentData.presentDays}</Text>
            <Text style={styles.statLabel}>Present</Text>
          </View>
          
          <View style={styles.statDivider} />
          
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: '#FF4C4C' }]}>{studentData.absentDays}</Text>
            <Text style={styles.statLabel}>Absent</Text>
          </View>
        </View>

        <View style={styles.leaveSummaryCard}>
          <View style={styles.leaveSummaryLeft}>
            <Ionicons name="calendar" size={24} color="#bfcc25" />
            <View style={styles.leaveSummaryText}>
              <Text style={styles.leaveSummaryLabel}>Total Leave Taken</Text>
              <Text style={styles.leaveSummaryValue}>{studentData.takenLeave} days</Text>
            </View>
          </View>
          <View style={styles.leaveSummaryBadge}>
            <Text style={styles.leaveSummaryBadgeText}>This Term</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Leave History</Text>

        <View style={styles.historyContainer}>
          {studentData.history.map((item) => (
            <View key={item.id} style={styles.historyCard}>
              <View style={styles.historyRow}>
                <View style={styles.historyDateBox}>
                  <Text style={styles.historyDateDay}>{item.date.split(' ')[1].replace(',', '')}</Text>
                  <Text style={styles.historyDateMonth}>{item.date.split(' ')[0]}</Text>
                </View>
                <View style={styles.historyContent}>
                  <Text style={styles.historyReason} numberOfLines={1}>{item.reason}</Text>
                  <View style={styles.historyMeta}>
                    <Ionicons name="time-outline" size={14} color="#9CA3AF" />
                    <Text style={styles.historyDuration}>{item.days} {item.days > 1 ? 'days' : 'day'}</Text>
                  </View>
                </View>
                <View style={styles.historyBadge}>
                  <Text style={styles.historyBadgeText}>Leave</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.infoBox}>
          <Ionicons name="information-circle-outline" size={20} color="#bfcc25" />
          <Text style={styles.infoText}>
            Parents can apply for leave at any time. The school will be notified immediately.
          </Text>
        </View>
      </ScrollView>

      <Portal>
        <Dialog visible={visible} onDismiss={hideDialog} style={styles.dialog}>
          <Dialog.Title style={styles.dialogTitle}>
            Apply Leave for {selectedStudent}
          </Dialog.Title>
          <Divider style={styles.dialogDivider}/>
          <ScrollView style={{ maxHeight: hp('70%') }} showsVerticalScrollIndicator={false}>
            <Dialog.Content style={styles.dialogContent}>
              <View style={styles.selectedStudentInfo}>
                <Avatar.Image size={wp('10%')} source={{ uri: students.find(s => s.name === selectedStudent)?.image }} />
                <View style={styles.selectedStudentDetails}>
                  <Text style={styles.selectedStudentName}>{selectedStudent}</Text>
                  <Text style={styles.selectedStudentGrade}>
                    {students.find(s => s.name === selectedStudent)?.grade}
                  </Text>
                </View>
              </View>

              <Text style={styles.formLabel}>Leave Type</Text>
              <Dropdown
                style={styles.dropdown}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                data={leaveTypes}
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder="Select Leave Category"
                value={leaveType}
                onChange={item => setLeaveType(item.value)}
              />

              <Text style={styles.formLabel}>Start Date</Text>
              <TextInput 
                placeholder="DD / MM / YYYY"
                mode="outlined" 
                outlineColor="#E5E7EB"
                activeOutlineColor="#bfcc25"
                style={styles.formInput}
              />

              <Text style={styles.formLabel}>End Date</Text>
              <TextInput 
                placeholder="DD / MM / YYYY"
                mode="outlined" 
                outlineColor="#E5E7EB"
                activeOutlineColor="#bfcc25"
                style={styles.formInput}
              />

              <Text style={styles.formLabel}>Reason for Leave</Text>
              <TextInput 
                placeholder="Briefly explain the reason for leave"
                mode="outlined" 
                multiline 
                numberOfLines={4} 
                outlineColor="#E5E7EB"
                activeOutlineColor="#bfcc25"
                style={styles.formTextArea}
              />

              <Text style={styles.formLabel}>Attachment (Optional)</Text>
              <TouchableOpacity style={styles.uploadBox}>
                <Ionicons name="cloud-upload-outline" size={22} color="#bfcc25" />
                <Text style={styles.uploadText}>Upload Medical Certificate or Letter</Text>
              </TouchableOpacity>
            </Dialog.Content>
          </ScrollView>
          
          <Dialog.Actions style={styles.dialogActions}>
            <Button onPress={hideDialog} textColor="#9CA3AF" style={styles.dialogButton}>Cancel</Button>
            <Button 
              mode="contained" 
              onPress={hideDialog} 
              buttonColor="#bfcc25" 
              style={styles.dialogButton}
            >
              Submit Application
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
};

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
  applyButton: {
    backgroundColor: '#bfcc25',
    borderRadius: 3,
    marginTop: hp('3%'),
    elevation: 0,
  },
  applyButtonContent: { 
    height: hp('6.5%'),
    flexDirection: 'row-reverse'
  },
  applyButtonLabel: { 
    fontWeight: '700', 
    fontSize: wp('4%'),
    letterSpacing: 0.3,
    color: '#FFFFFF',
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 5,
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('4%'),
    marginTop: hp('2%'),
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontWeight: '800',
    color: '#111827',
    fontSize: wp('4.5%'),
  },
  statLabel: {
    color: '#6B7280',
    fontWeight: '600',
    fontSize: wp('2.8%'),
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: hp('3%'),
    backgroundColor: '#E5E7EB',
  },
  leaveSummaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'white',
    borderRadius: 4,
    padding: hp('2%'),
    marginTop: hp('2%'),
  },
  leaveSummaryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  leaveSummaryText: {
    marginLeft: wp('3%'),
  },
  leaveSummaryLabel: {
    fontSize: wp('3.4%'),
    color: '#6B7280',
    fontWeight: '500',
  },
  leaveSummaryValue: {
    fontSize: wp('4.5%'),
    fontWeight: '800',
    color: '#111827',
    marginTop: 2,
  },
  leaveSummaryBadge: {
    backgroundColor: '#bfcc2515',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  leaveSummaryBadgeText: {
    color: '#bfcc25',
    fontSize: wp('3%'),
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: wp('4.2%'),
    fontWeight: '800',
    color: '#111827',
    marginTop: hp('3%'),
    marginBottom: hp('1.5%'),
  },
  historyContainer: {
    backgroundColor: '#FFFFFF',
    gap: hp('1%'),
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    padding: hp('1.2%'),
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('2%'),
  },
  historyDateBox: {
    width: wp('12%'),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 6,
    paddingVertical: hp('0.8%'),
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  historyDateDay: {
    fontSize: wp('3.8%'),
    fontWeight: '700',
    color: '#111827',
  },
  historyDateMonth: {
    fontSize: wp('2.6%'),
    color: '#6B7280',
    fontWeight: '500',
    marginTop: 2,
  },
  historyContent: {
    flex: 1,
    paddingLeft: wp('1%'),
  },
  historyReason: {
    fontSize: wp('3.8%'),
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  historyMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  historyDuration: {
    fontSize: wp('3%'),
    color: '#6B7280',
    marginLeft: 4,
  },
  historyBadge: {
    backgroundColor: '#bfcc25',
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1%'),
    borderRadius: 3,
    minWidth: wp('10%'),
    alignItems: 'center',
  },
  historyBadgeText: {
    fontSize: wp('3%'),
    fontWeight: '600',
    color: 'white',
    textTransform: 'capitalize',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 8,
    padding: hp('2%'),
    marginTop: hp('2%'),
  },
  infoText: {
    marginLeft: wp('2%'),
    fontSize: wp('3.2%'),
    color: '#6B7280',
    flex: 1,
  },
  dialog: { 
    backgroundColor: 'white', 
    borderRadius: 5,
    width: wp('95%'),
    alignSelf: 'center',
    tintColor:'blue'
  },
  dialogTitle: { 
    fontWeight: '800',
    fontSize: wp('4.8%'),
    color: '#111827',
    paddingBottom: 0,
  },
  dialogDivider: {
    backgroundColor: '#F3F4F6',
    marginHorizontal: wp('4%'),
  },
  dialogContent: {
    paddingTop: 10,
  },
  selectedStudentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 8,
    padding: hp('1.5%'),
    marginBottom: hp('2%'),
  },
  selectedStudentDetails: {
    marginLeft: wp('3%'),
  },
  selectedStudentName: {
    fontSize: wp('4%'),
    fontWeight: '700',
    color: '#111827',
  },
  selectedStudentGrade: {
    fontSize: wp('3.2%'),
    color: '#6B7280',
    marginTop: 2,
  },
  formLabel: {
    fontSize: wp('3.6%'),
    fontWeight: '900',
    color: '#374151',
    marginTop:hp('1%'),
    marginBottom:hp('1%'),
  },
  formInput: { 
    backgroundColor: 'white',
    fontSize: wp('3.8%'),
    height: hp('7%'),
    marginBottom: hp('1%'),
  },
  formTextArea: {
    backgroundColor: 'white',
    fontSize: wp('3.8%'),
    minHeight: hp('10%'),
  },
  dropdown: {
    height: hp('7%'),
    borderColor: '#E5E7EB',
    borderWidth: 1,
    borderRadius: 3,
    paddingHorizontal: 12,
    backgroundColor: 'white',
    marginBottom: hp('1%'),
  },
  placeholderStyle: { 
    fontSize: wp('3.8%'), 
    color: '#9CA3AF' 
  },
  selectedTextStyle: { 
    fontSize: wp('3.8%'), 
    color: '#111827' 
  },
  uploadBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#bfcc25',
    borderRadius: 6,
    padding: 14,
    marginTop: 5,
    backgroundColor: '#bfcc2505',
  },
  uploadText: {
    marginLeft: 10,
    color: '#374151',
    fontSize: wp('3.4%'),
    fontWeight: '500',
    flex: 1,
  },
  dialogActions: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    justifyContent: 'flex-end',
    gap: 8,
  },
  dialogButton: {
    borderRadius: 3,
  },
});

export default ParentLeave;