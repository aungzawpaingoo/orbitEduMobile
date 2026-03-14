import React, { useState } from 'react';
import { StyleSheet, View, Image, Linking, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Avatar, useTheme, Button, TextInput } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CoverImage from '../../../assets/coverOne.jpg';

const dummyStudent = {
  name: 'John Doe',
  grade: '10',
  section: 'A',
  roll: '23',
  studentId: 'STD12345',
  teachers: 'Mr. Smith, Mrs. Johnson',
  academicYear: '2025-2026',
  motherName: 'Jane Doe',
  fatherName: 'Michael Doe',
  photo: null,
  performance: {
    subjectWise: 'Math: 95, English: 88, Science: 92',
    termWise: 'Term 1: 90, Term 2: 92',
    gpa: '3.8',
    rank: '5',
    strengths: ['Math', 'Science', 'Arts', 'Sports', 'Leadership'],
    weakSubjects: ['History', 'Geography'],
  },
  fees: {
    total: '$2000',
    paid: '$1500',
    pending: '$500',
    status: 'Partial', // Paid / Unpaid / Partial
    history: 'Paid on 01/05/2025',
    nextDue: '15/12/2025',
    receipts: 'R001, R002',
  },
};

const StudentDetails = ({ route }) => {
  const student = dummyStudent;
  const theme = useTheme();
  const [selectedTab, setSelectedTab] = useState('details');

  const handleCall = () => {
    const testPhoneNumber = '09123456789';
    Linking.openURL(`tel:${testPhoneNumber}`);
  };

  const RenderInput = ({ label, value }) => (
    <TextInput
      value={value || ''}
      editable={false}
      mode="flat"
      label={label}
      underlineColor="transparent"
      activeUnderlineColor="transparent"
      style={styles.input}
      theme={{ colors: { onSurfaceVariant: '#374151', text: '#374151' } }}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.coverContainer}>
        <Image source={CoverImage} style={styles.coverImage} resizeMode="cover" />
        <View style={styles.avatarContainer}>
          <Avatar.Image
            size={wp('26%')}
            source={
              student.photo
                ? { uri: student.photo }
                : require('../../../assets/placeholderProfile.jpg')
            }
          />
        </View>
      </View>

      <View style={styles.headerInfo}>
        {/* <Text style={styles.name}>{student.name}</Text>
        <Text style={styles.grade}>Grade {student.grade}</Text> */}

        <View style={styles.rowContainer}>
          <View style={styles.leftSide}>
            <Text style={styles.name}>{student.name}</Text>
            <Text style={styles.grade}>Grade {student.grade}</Text>
          </View>
          <View style={styles.rightSide}>
            <Text style={styles.attendanceOverview}>Attendance: 95%</Text>
            <Text style={styles.currentStatus}>Status: Present</Text>
          </View>
        </View>

      </View>

      <Button
        mode="contained"
        icon="phone"
        onPress={handleCall}
        contentStyle={styles.callButtonContent}
        labelStyle={styles.callButtonLabel}
        style={styles.callButton}
      >
        Call Parents
      </Button>

      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabItem, selectedTab === 'details' && styles.activeTab]}
          onPress={() => setSelectedTab('details')}
        >
          <View style={styles.tabTitleRow}>
            <Ionicons
              name="person-circle-outline"
              size={wp('4.5%')}
              color={selectedTab === 'details' ? '#bfcc25' : '#6B7280'}
            />
            <Text style={[styles.tabText, selectedTab === 'details' && styles.activeTabText]}>
              Profile
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, selectedTab === 'performance' && styles.activeTab]}
          onPress={() => setSelectedTab('performance')}
        >
          <View style={styles.tabTitleRow}>
            <Ionicons
              name="analytics-outline"
              size={wp('4.5%')}
              color={selectedTab === 'performance' ? '#bfcc25' : '#6B7280'}
            />
            <Text
              style={[styles.tabText, selectedTab === 'performance' && styles.activeTabText]}
            >
              Performance
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, selectedTab === 'fees' && styles.activeTab]}
          onPress={() => setSelectedTab('fees')}
        >
          <View style={styles.tabTitleRow}>
            <Ionicons
              name="cash-outline"
              size={wp('4.5%')}
              color={selectedTab === 'fees' ? '#bfcc25' : '#6B7280'}
            />
            <Text style={[styles.tabText, selectedTab === 'fees' && styles.activeTabText]}>
              Fees
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.tabContent}>
        {selectedTab === 'details' && (
          <ScrollView
            contentContainerStyle={styles.scrollPad}
            showsVerticalScrollIndicator={false}
          >
            {/* <Text style={styles.sectionTitle}>Profile Details</Text> */}
            <RenderInput label="Student ID" value={student.studentId} />
            <RenderInput label="Class / Grade" value={student.grade} />
            <RenderInput label="Section" value={student.section} />
            <RenderInput label="Roll Number" value={student.roll} />
            <RenderInput label="Assigned Teachers" value={student.teachers} />
            <RenderInput label="Academic Year" value={student.academicYear} />
            <RenderInput label="Mother Name" value={student.motherName} />
            <RenderInput label="Father Name" value={student.fatherName} />
          </ScrollView>
        )}

        {selectedTab === 'performance' && (
          <ScrollView
            contentContainerStyle={styles.scrollPad}
            showsVerticalScrollIndicator={false}
          >
            {/* <Text style={styles.sectionTitle}>Exam Scores</Text> */}
            <RenderInput label="Subject-wise Scores" value={student.performance?.subjectWise} />
            <RenderInput label="Term-wise Scores" value={student.performance?.termWise} />

            <Text style={styles.sectionTitle}>Grade Summary</Text>
            <RenderInput label="GPA" value={student.performance?.gpa} />

            <Text style={styles.sectionTitle}>Class Ranking</Text>
            <RenderInput label="Rank" value={student.performance?.rank} />

            <Text style={styles.sectionTitle}>Top 5 Strengths</Text>
            <RenderInput label="Strengths" value={student.performance?.strengths?.join(', ')} />

            <Text style={styles.sectionTitle}>Weak Subjects</Text>
            <RenderInput label="Weak Subjects" value={student.performance?.weakSubjects?.join(', ')} />
          </ScrollView>
        )}

        {selectedTab === 'fees' && (
          <ScrollView
            contentContainerStyle={styles.scrollPad}
            showsVerticalScrollIndicator={false}
          >
            {/* <Text style={styles.sectionTitle}>Fees Details</Text> */}
            {/* Fees Details */}
            <RenderInput label="Total Fees" value={student.fees?.total} />
            <RenderInput label="Paid" value={student.fees?.paid} />
            <RenderInput label="Pending" value={student.fees?.pending} />
            <RenderInput label="Fee Status" value={student.fees?.status || 'Partial'} />
            <RenderInput label="Payment History" value={student.fees?.history || 'No records'} />
            <RenderInput label="Next Due Date" value={student.fees?.nextDue || 'N/A'} />
            <RenderInput label="Receipt Records" value={student.fees?.receipts || 'No receipts'} />

          </ScrollView>
        )}
      </View>
    </View>
  );
};

export default StudentDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  coverContainer: {
    width: '100%',
    height: hp('20%'),
    backgroundColor: '#E5E7EB',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  avatarContainer: {
    position: 'absolute',
    bottom: -hp('6%'),
    left: wp('6%'),
    borderRadius: wp('50%'),
    borderWidth: 3,
    borderColor: '#fff',
    overflow: 'hidden',
  },
  headerInfo: {
    marginTop: hp('8%'),
    marginHorizontal: wp('3%'),
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp('0%'),
    marginVertical: hp('1%'),
  },
  leftSide: {
    flexDirection: 'column',
  },
  rightSide: {
    flexDirection: 'column',
    // alignItems: 'flex-end',
  },
  rowText: {
    fontSize: wp('4%'),
    color: '#374151',
  },

  name: {
    fontSize: wp('5.8%'),
    fontWeight: '700',
    color: '#111827',
    marginBottom:hp('0.5%')
  },
  grade: {
    fontSize: wp('4%'),
    color: '#6B7280',
  },

  attendanceOverview: {
    fontSize: wp('4%'),
    fontWeight: '700',
    color: '#111827',
    marginBottom:hp('0.5%')
  },

  currentStatus: {
    fontSize: wp('4%'),
    color: '#bfcc25',
  },


  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: hp('3%'),
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tabItem: {
    paddingVertical: hp('1%'),
    width: '33%',
    alignItems: 'center',
  },
  tabTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('1.2%'),
  },
  tabText: {
    fontSize: hp('1.8%'),
    color: 'black',
    fontWeight: '500',
    marginLeft: wp('1%'),
  },
  activeTab: {
    borderBottomWidth: 1,
    borderBottomColor: '#bfcc25',
  },
  activeTabText: {
    color: '#bfcc25',
    fontWeight: '700',
  },
  tabContent: {
    flex: 1,
    paddingHorizontal: wp('6%'),
  },
  scrollPad: {
    paddingTop: hp('3%'),
    paddingBottom: hp('10%'),
  },
  callButton: {
    marginHorizontal: wp('8%'),
    marginTop: hp('2%'),
    borderRadius: wp('1.2%'),
    elevation: 0,
    backgroundColor: '#bfcc25',
  },
  callButtonContent: {
    paddingVertical: hp('0.3%'),
  },
  callButtonLabel: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: 'white',
  },
  sectionTitle: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: '#111827',
    marginBottom: hp('1%'),
    marginTop: hp('1.2%'),
  },
  input: {
    backgroundColor: 'transparent',
    marginBottom: hp('1.8%'),
    paddingHorizontal: 0,
  },
});
