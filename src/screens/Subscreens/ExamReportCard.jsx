import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Avatar, ProgressBar, Divider } from 'react-native-paper';

const ExamReportCard = () => {
  const [selectedStudent, setSelectedStudent] = useState('Leo');
  const [activeMonth, setActiveMonth] = useState('Jan');

  const students = [
    { id: 1, name: 'Leo', grade: 'Grade 2', image: 'https://media.istockphoto.com/id/1399611777/photo/portrait-of-a-smiling-little-brown-haired-boy-looking-at-the-camera-happy-kid-with-good.jpg?s=612x612&w=0&k=20&c=qZ63xODwrnc81wKK0dwc3tOEf2lghkQQKmotbF11q7Q=' },
    { id: 2, name: 'Mia', grade: 'Grade K', image: 'https://static.vecteezy.com/system/resources/thumbnails/069/394/382/small/joyful-asian-girl-with-ponytails-laughing-resting-chin-on-hands-white-background-free-photo.jpg' },
    { id: 3, name: 'Baby Alex', grade: 'Nursery', image: 'https://t3.ftcdn.net/jpg/02/84/51/00/360_F_284510053_9EA7vNLlgeZajPOMzaToA8gAOqgDWDtW.jpg' },
  ];

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const examResults = [
    { subject: 'Mathematics', marks: 88, total: 100, grade: 'A' },
    { subject: 'Science', marks: 94, total: 100, grade: 'A+' },
    { subject: 'English', marks: 82, total: 100, grade: 'A' },
    { subject: 'Social Studies', marks: 75, total: 100, grade: 'B+' },
    { subject: 'Art & Craft', marks: 90, total: 100, grade: 'A+' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* --- Header: Student Selector (Kid Filter) --- */}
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
              <Avatar.Image size={wp('14%')} source={{ uri: student.image }} />
            </View>
            <Text style={[
                styles.studentNameText,
                selectedStudent === student.name && styles.activeStudentText
            ]}>
              {`${student.name} - ${student.grade}`}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* --- Monthly Tabs --- */}
      <View style={styles.tabContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabScroll}>
          {months.map((month) => (
            <TouchableOpacity 
              key={month} 
              onPress={() => setActiveMonth(month)}
              style={[styles.tabItem, activeMonth === month && styles.activeTabItem]}
            >
              <Text style={[styles.tabText, activeMonth === month && styles.activeTabText]}>
                {month}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        
        {/* --- Overall Performance Summary --- */}
        <View style={styles.overallCard}>
            <View>
                <Text style={styles.overallLabel}>Monthly Performance</Text>
                <Text style={styles.overallScore}>85.8%</Text>
            </View>
            <View style={styles.statusBox}>
                <Text style={styles.statusText}>PASSED</Text>
            </View>
        </View>

        {/* --- Subject Results List --- */}
        <Text style={styles.sectionTitle}>{activeMonth} Exam Results</Text>
        
        <View style={styles.tableCard}>
            {examResults.map((item, index) => (
                <View key={index}>
                    <View style={styles.resultRow}>
                        <View style={styles.subjectHeader}>
                            <Text style={styles.subjectTitle}>{item.subject}</Text>
                            <Text style={styles.marksText}>{item.marks}/{item.total}</Text>
                        </View>
                        <ProgressBar 
                            progress={item.marks / 100} 
                            color="#bfcc25" 
                            style={styles.progress} 
                        />
                        <View style={styles.gradeContainer}>
                            <Text style={styles.gradeLabel}>Grade: </Text>
                            <Text style={styles.gradeValue}>{item.grade}</Text>
                        </View>
                    </View>
                    {index < examResults.length - 1 && <Divider style={styles.rowDivider} />}
                </View>
            ))}
        </View>

        {/* --- Footer Note --- */}
        <View style={styles.noteBox}>
            <Text style={styles.noteTitle}>Class Teacher's Observation</Text>
            <Text style={styles.noteText}>
                {selectedStudent} has shown remarkable improvement in Science this month. 
                Keep maintaining this consistency in all subjects.
            </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  /* --- Student Filter Styles --- */
  studentRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: hp('2%'),
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  studentItem: { alignItems: 'center' },
  imageCircle: {
    padding: 2,
    marginBottom: 5,
    borderRadius: wp('100%'),
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  activeImageCircle: { borderColor: '#bfcc25' },
  studentNameText: { 
    fontSize: wp('3.2%'), 
    fontWeight: '600', 
    color: '#6B7280' 
  },
  activeStudentText: { color: '#111827', fontWeight: '800' },

  /* --- Tab Styles --- */
  tabContainer: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  tabScroll: { paddingHorizontal: wp('4%'), paddingVertical: hp('1.5%') },
  tabItem: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 4,
    backgroundColor: '#F9FAFB',
  },
  activeTabItem: { backgroundColor: '#bfcc25' },
  tabText: { fontWeight: '700', color: '#9CA3AF', fontSize: wp('3.5%') },
  activeTabText: { color: '#FFFFFF' },

  /* --- Content Styles --- */
  content: { padding: wp('5%') },
  overallCard: {
    backgroundColor: '#111827',
    padding: 20,
    borderRadius: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  overallLabel: { color: '#9CA3AF', fontSize: wp('3.2%'), fontWeight: '700', textTransform: 'uppercase' },
  overallScore: { color: '#FFFFFF', fontSize: wp('7%'), fontWeight: '900', marginTop: 5 },
  statusBox: {
    backgroundColor: '#bfcc25',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 2,
  },
  statusText: { color: '#FFFFFF', fontWeight: '900', fontSize: wp('3%') },

  sectionTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '900',
    color: '#111827',
    marginBottom: 15,
  },
  tableCard: {
    borderWidth: 0,
    borderColor: '#F3F4F6',
    borderRadius: 4,
    paddingHorizontal: 15,
  },
  resultRow: { paddingVertical: 18 },
  subjectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  subjectTitle: { fontSize: wp('4%'), fontWeight: '800', color: '#374151' },
  marksText: { fontSize: wp('3.8%'), fontWeight: '700', color: '#bfcc25' },
  progress: { height: 8, borderRadius: 4, backgroundColor: '#F3F4F6' },
  gradeContainer: { flexDirection: 'row', marginTop: 10 },
  gradeLabel: { fontSize: wp('3.5%'), color: '#9CA3AF', fontWeight: '600' },
  gradeValue: { fontSize: wp('3.5%'), color: '#111827', fontWeight: '800' },
  rowDivider: { backgroundColor: '#F3F4F6' },

  noteBox: {
    marginTop: 25,
    marginBottom:40,
    padding: 15,
    backgroundColor: '#F9FAFB',
    borderRadius: 4,
    borderLeftWidth: 4,
    borderLeftColor: '#bfcc25',
  },
  noteTitle: { fontSize: wp('3.5%'), fontWeight: '800', color: '#111827', marginBottom: 4 },
  noteText: { fontSize: wp('3.2%'), color: '#4B5563', lineHeight: 18 },
});

export default ExamReportCard;