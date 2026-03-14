import React, { useState } from 'react'
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  TextInput,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons as Icon } from '@expo/vector-icons'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { Button } from 'react-native-paper'

const students = [
  {
    id: 'STU-001',
    name: 'Aung Min Khant',
    nickname: 'Min Khant',
    grade: 'Grade 5',
    gender: 'Male',
    dob: '2014-06-12',
    address: 'Yangon, Myanmar',
    emergencyContact: '09 123 456 789',
    avatar:
      'https://i0.wp.com/tylerdurdenoutfit.com/wp-content/uploads/2025/11/Tyler-Durden-Toucan-Shirt-Iconic-Fight-Club-Vintage-Design.webp',
  },
  {
    id: 'STU-002',
    name: 'May Thiri Tun',
    nickname: 'May',
    grade: 'Grade 2',
    gender: 'Female',
    dob: '2017-09-03',
    address: 'Mandalay, Myanmar',
    emergencyContact: '09 987 654 321',
    avatar:
      'https://static.wikia.nocookie.net/fightclub/images/b/bc/The_Narrator.png',
  },
]

const ParentStudentProfile = () => {
  const [selectedStudent, setSelectedStudent] = useState(students[0])
  const [showDropdown, setShowDropdown] = useState(false)
  const [isEditing, setIsEditing] = useState(false)

  const handleChange = (key, value) => {
    setSelectedStudent({ ...selectedStudent, [key]: value })
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#bfcc25" />

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Student Selector */}
        <Text style={styles.mainTitle}>Student Profile</Text>

        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setShowDropdown(!showDropdown)}
        >
          <View style={styles.dropdownLeft}>
            <Image source={{ uri: selectedStudent.avatar }} style={styles.avatar} />
            <View>
              <Text style={styles.dropdownName}>{selectedStudent.name}</Text>
              <Text style={styles.dropdownGrade}>{selectedStudent.grade}</Text>
            </View>
          </View>
          <Icon name="chevron-down" size={20} />
        </TouchableOpacity>

        {showDropdown && (
          <View style={styles.dropdownList}>
            {students.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.dropdownItem}
                onPress={() => {
                  setSelectedStudent(item)
                  setShowDropdown(false)
                  setIsEditing(false)
                }}
              >
                <Image source={{ uri: item.avatar }} style={styles.avatarSmall} />
                <View>
                  <Text style={styles.dropdownItemName}>{item.name}</Text>
                  <Text style={styles.dropdownItemGrade}>{item.grade}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Profile Card */}
        <View style={styles.card}>
          {/* Avatar */}
          <View style={styles.avatarCenter}>
            <Image source={{ uri: selectedStudent.avatar }} style={styles.profileAvatar} />
            {isEditing && (
              <TouchableOpacity style={styles.cameraBtn}>
                <Icon name="camera" size={18} color="white" />
              </TouchableOpacity>
            )}
          </View>

          {/* Fields */}
          <ProfileField label="Student ID" value={selectedStudent.id} readOnly />
          <ProfileField label="Full Name" value={selectedStudent.name} readOnly />
          <ProfileField
            label="Nickname"
            value={selectedStudent.nickname}
            editable={isEditing}
            onChange={(v) => handleChange('nickname', v)}
          />
          <ProfileField label="Grade" value={selectedStudent.grade} readOnly />
          <ProfileField
            label="Gender"
            value={selectedStudent.gender}
            editable={isEditing}
            onChange={(v) => handleChange('gender', v)}
          />
          <ProfileField
            label="Date of Birth"
            value={selectedStudent.dob}
            editable={isEditing}
            onChange={(v) => handleChange('dob', v)}
          />
          <ProfileField
            label="Address"
            value={selectedStudent.address}
            editable={isEditing}
            onChange={(v) => handleChange('address', v)}
          />
          <ProfileField
            label="Emergency Contact"
            value={selectedStudent.emergencyContact}
            editable={isEditing}
            onChange={(v) => handleChange('emergencyContact', v)}
          />
        </View>

        {/* Actions */}
        <View style={styles.buttonRow}>
          {!isEditing ? (
            <Button
              mode="contained"
              buttonColor="#bfcc25"
              onPress={() => setIsEditing(true)}
            >
              Edit Profile
            </Button>
          ) : (
            <>
              <Button
                mode="outlined"
                onPress={() => setIsEditing(false)}
              >
                Cancel
              </Button>
              <Button
                mode="contained"
                buttonColor="#bfcc25"
                onPress={() => {
                  setIsEditing(false)
                  console.log('Save profile', selectedStudent)
                }}
              >
                Save Changes
              </Button>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default ParentStudentProfile

const ProfileField = ({ label, value, editable, onChange, readOnly }) => (
  <View style={styles.field}>
    <Text style={styles.fieldLabel}>{label}</Text>
    <TextInput
      value={value}
      editable={!readOnly && editable}
      onChangeText={onChange}
      style={[
        styles.fieldInput,
        readOnly && styles.readOnly,
        !editable && !readOnly && styles.disabled,
      ]}
    />
  </View>
)

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: 'white' },
  container: { paddingHorizontal: wp('4%') },

  mainTitle: { fontSize: hp('2.1%'), fontWeight: '600', marginBottom: hp('2%') },

  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: wp('3.5%'),
    borderRadius: 6,
  },
  dropdownLeft: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: wp('10%'), height: wp('10%'), borderRadius: 6, marginRight: wp('3%') },
  dropdownName: { fontWeight: '600' },
  dropdownGrade: { color: '#6B7280', fontSize: wp('3.2%') },

  dropdownList: { marginTop: hp('1%'), borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 6 },
  dropdownItem: { flexDirection: 'row', alignItems: 'center', padding: wp('3%') },
  avatarSmall: { width: wp('8%'), height: wp('8%'), borderRadius: 6, marginRight: wp('3%') },

  card: {
    borderWidth: 1,
    borderColor: '#bfcc25',
    borderRadius: 8,
    padding: wp('4%'),
    marginTop: hp('3%'),
  },

  avatarCenter: { alignItems: 'center', marginBottom: hp('2%') },
  profileAvatar: { width: wp('26%'), height: wp('26%'), borderRadius: wp('13%') },
  cameraBtn: {
    position: 'absolute',
    bottom: 0,
    right: wp('32%'),
    backgroundColor: '#bfcc25',
    padding: 6,
    borderRadius: 20,
  },

  field: { marginBottom: hp('1.6%') },
  fieldLabel: { fontSize: wp('3.3%'), color: '#6B7280', marginBottom: 4 },
  fieldInput: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 6,
    padding: wp('3%'),
    fontSize: wp('3.6%'),
  },
  readOnly: { backgroundColor: '#F9FAFB' },
  disabled: { backgroundColor: '#F3F4F6' },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('3%'),
    gap: wp('4%'),
  },
})
