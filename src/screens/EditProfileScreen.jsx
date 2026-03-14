// import React, { useState } from 'react';
// import { StyleSheet, View, Image, ScrollView } from 'react-native';
// import { TextInput, Button, Text, TouchableRipple } from 'react-native-paper';
// import { Ionicons } from '@expo/vector-icons';
// import CoverImage from '../../assets/coverOne.jpg';
// import profileImage from '../../assets/Logo.png';
// import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// const EditProfileScreen = () => {
//   const [activeTab, setActiveTab] = useState('personal');
//   const [isEdit, setIsEdit] = useState(false);

//   const [profile, setProfile] = useState({
//     teacherId: "TCH-001",
//     name: 'John Doe',
//     email: 'johndoe@example.com',
//     phone: '+1234567890',
//     position: 'Math Teacher',
//     department: 'Mathematics',
//     assignedClasses: 'Grade 3 (A,B), Grade 5 (Math)',
//     joinedDate: '2021-06-15',
//     employmentType: 'Full-time',
//     attachments: ['Resume.pdf', 'Certificates.pdf', 'Transcript.pdf'],
//     other: 'Additional info about the teacher with detailed notes.'
//   });

//   const handleChange = (key, value) => {
//     setProfile({ ...profile, [key]: value });
//   };

//   const renderContent = () => {
//     switch (activeTab) {
//       case 'personal':
//         return (
//           <ScrollView style={styles.innerScroll}>
//             <View style={styles.tabContent}>
//               {[
//                 { key: 'teacherId', label: 'Teacher ID' },
//                 { key: 'name', label: 'Name' },
//                 { key: 'email', label: 'Email' },
//                 { key: 'phone', label: 'Phone' },
//                 { key: 'position', label: 'Position' },
//                 { key: 'department', label: 'Department / Subject' },
//                 { key: 'assignedClasses', label: 'Assigned Classes' },
//                 { key: 'joinedDate', label: 'Joined Date' },
//                 { key: 'employmentType', label: 'Employment Type' }
//               ].map((field) => (
//                 <View key={field.key} style={styles.field}>
//                   <Text style={styles.label}>{field.label}</Text>
//                   {isEdit ? (
//                     <TextInput
//                       mode="outlined"
//                       value={profile[field.key]}
//                       onChangeText={(text) => handleChange(field.key, text)}
//                       style={styles.input}
//                     />
//                   ) : (
//                     <Text style={styles.value}>{profile[field.key]}</Text>
//                   )}
//                 </View>
//               ))}
//             </View>
//           </ScrollView>
//         );

//       case 'attachments':
//         return (
//           <ScrollView style={styles.innerScroll}>
//             <View style={styles.tabContent}>
//               {profile.attachments.map((file, i) => (
//                 <TouchableRipple key={i} style={styles.attachment}>
//                   <View style={styles.attachmentRow}>
//                     <Ionicons name="download-outline" size={22} color="#bfcc25" />
//                     <Text style={styles.attachmentText}>{file}</Text>
//                   </View>
//                 </TouchableRipple>
//               ))}
//             </View>
//           </ScrollView>
//         );

//       case 'other':
//         return (
//           <ScrollView style={styles.innerScroll}>
//             <View style={styles.tabContent}>
//               {isEdit ? (
//                 <TextInput
//                   mode="outlined"
//                   multiline
//                   numberOfLines={4}
//                   value={profile.other}
//                   onChangeText={(text) => handleChange('other', text)}
//                   style={[styles.input, { height: hp('15%') }]}
//                 />
//               ) : (
//                 <Text style={styles.value}>{profile.other}</Text>
//               )}
//             </View>
//           </ScrollView>
//         );
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <View>
//         <Image source={CoverImage} style={styles.coverPhoto} />
//         <View style={styles.profileRow}>
//           <Image source={profileImage} style={styles.profilePhoto} />
//           <Button
//             mode="contained"
//             icon={isEdit ? 'eye' : 'pencil'}
//             style={styles.editButton}
//             onPress={() => setIsEdit(!isEdit)}
//             textColor="#fff"
//           >
//             {isEdit ? 'View' : 'Edit'}
//           </Button>
//         </View>
//       </View>

//       <View style={styles.tabsContainer}>
//         <TouchableRipple
//           style={[styles.tabButton, activeTab === 'personal' && styles.activeTab]}
//           onPress={() => setActiveTab('personal')}
//         >
//           <View style={styles.tabRow}>
//             <Ionicons name="person-outline" size={18} color="#000" />
//             <Text style={styles.tabText}>Personal Info</Text>
//           </View>
//         </TouchableRipple>

//         <TouchableRipple
//           style={[styles.tabButton, activeTab === 'attachments' && styles.activeTab]}
//           onPress={() => setActiveTab('attachments')}
//         >
//           <View style={styles.tabRow}>
//             <Ionicons name="folder-outline" size={18} color="#000" />
//             <Text style={styles.tabText}>Attachments</Text>
//           </View>
//         </TouchableRipple>

//         <TouchableRipple
//           style={[styles.tabButton, activeTab === 'other' && styles.activeTab]}
//           onPress={() => setActiveTab('other')}
//         >
//           <View style={styles.tabRow}>
//             <Ionicons name="information-circle-outline" size={18} color="#000" />
//             <Text style={styles.tabText}>Other Info</Text>
//           </View>
//         </TouchableRipple>
//       </View>

//       <View style={styles.contentWrapper}>{renderContent()}</View>

//       {isEdit && (
//         <Button
//           mode="contained"
//           style={styles.saveButton}
//           icon={'content-save'}
//           onPress={() => setIsEdit(false)}
//           textColor="white"
//         >
//           Save
//         </Button>
//       )}
//     </View>
//   );
// };

// export default EditProfileScreen;

// const styles = StyleSheet.create({
  
//   container: { 
//     flex: 1, 
//     backgroundColor: '#fff' 
//   },

//   coverPhoto: { 
//     width: wp('100%'), 
//     height: hp('20%') 
//   },

//   profileRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: wp('5%'),
//     marginTop: hp('-8%'),
//     marginBottom: hp('1%')
//   },
//   profilePhoto: {
//     width: wp('30%'),
//     height: hp('15%'),
//     borderRadius: 100,
//     borderWidth: 2,
//     borderColor: '#bfcc25'
//   },

//   editButton: { 
//     backgroundColor: 'black', 
//     borderRadius: 4 
//   },

//   tabsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee'
//   },

//   tabButton: { 
//     paddingVertical: hp('1%') 
//   },

//   activeTab: {
//     borderBottomWidth: wp('0.5%'),
//     borderBottomColor: '#bfcc25'
//   },

//   tabRow: { 
//     flexDirection: 'row', 
//     alignItems: 'center', 
//     gap: 5 },

//   tabText: {
//     fontSize: hp('1.8%'),
//     color: '#000',
//     fontWeight: '600'
//   },

//   contentWrapper: { flex: 1 },
  
//   innerScroll: { flex: 1 },

//   tabContent: {
//     paddingHorizontal: wp('6%'),
//     paddingVertical: hp('1%')
//   },

//   field: { 
//     marginBottom: hp('3%') 
//   },

//   label: {
//     fontSize: hp('1.5%'),
//     color: '#888',
//     marginBottom: hp('0.5%')
//   },

//   value: {
//     fontSize: hp('2%'),
//     color: '#000'
//   },

//   input: {
//     fontSize: hp('2%'),
//     backgroundColor: '#fff'
//   },

//   attachment: {
//     paddingVertical: hp('2.5%'),
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee'
//   },

//   attachmentRow: { 
//     flexDirection: 'row', 
//     alignItems: 'center' },

//   attachmentText: {
//     marginLeft: wp('3%'),
//     fontSize: hp('2%'),
//     color: '#000'
//   },

//   saveButton: {
//     margin: hp('3%'),
//     backgroundColor: '#bfcc25',
//     borderRadius: 5,
//     paddingVertical: hp('0.5%')
//   }
// });





import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Image, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Text, TouchableRipple, ActivityIndicator } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import CoverImage from '../../assets/coverOne.jpg';
import profileImage from '../../assets/Logo.png';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import API from '../api/axios';

const EditProfileScreen = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [isEdit, setIsEdit] = useState(false);
  const [loading, setLoading] = useState(true);
  const [profileId, setProfileId] = useState(null);

  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    employee_code: '',
    designation: '',
    department: '',
    grade_levels_assigned: '',
    date_of_joining: '',
    employment_type: '',
    attachments: [],
    profile_photo: null,
    other: '',
  });

  /* ================= FETCH ================= */

  const fetchProfile = async () => {
    try {
      const [userRes, profileRes] = await Promise.all([
        API.get('/teachers/me'),
        API.get('/profile/me'),
      ]);

      const user = userRes.data;
      const prof = profileRes.data;

      console.log('Profile', prof);
      //console.log('User', user);

      setProfileId(prof?.id);

      setProfile({
        name: user?.username,
        email: user?.email || '',
        phone: prof?.phone_number || '',
        employee_code: prof?.employee_code || '',
        designation: prof?.designation || '',
        department: prof?.department || '',
        grade_levels_assigned: prof?.grade_levels_assigned || '',
        date_of_joining: prof?.date_of_joining || '',
        employment_type: prof?.employment_type || '',
        attachments: prof?.attachments || [],
        profile_photo: prof?.profile_photo || null,
        other: prof?.education_background || '',
      });
    } catch (err) {
      console.error('Fetch profile error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  /* ================= UPDATE ================= */

  const handleSave = async () => {
    try {
      const payload = {
        phone_number: profile.phone,
        employee_code: profile.employee_code,
        designation: profile.designation,
        department: profile.department,
        grade_levels_assigned: profile.grade_levels_assigned,
        date_of_joining: profile.date_of_joining,
        employment_type: profile.employment_type,
        education_background: profile.other,
      };

      await API.put(`/profile/${profileId}`, payload);

      Alert.alert('Success', 'Profile updated successfully');
      setIsEdit(false);
    } catch (err) {
      console.error('Update profile error:', err);
      Alert.alert('Error', 'Failed to update profile');
    }
  };

  const handleChange = (key, value) => {
    setProfile({ ...profile, [key]: value });
  };

  /* ================= UI ================= */

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#bfcc25" />
      </View>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'personal':
        return (
          <ScrollView style={styles.innerScroll}>
            <View style={styles.tabContent}>
              {[
                { key: 'employee_code', label: 'Employee Code' },
                { key: 'name', label: 'Name' },
                { key: 'email', label: 'Email' },
                { key: 'phone', label: 'Phone' },
                { key: 'designation', label: 'Designation' },
                { key: 'department', label: 'Department' },
                { key: 'grade_levels_assigned', label: 'Assigned Grades' },
                { key: 'date_of_joining', label: 'Joined Date' },
                { key: 'employment_type', label: 'Employment Type' }
              ].map((field) => (
                <View key={field.key} style={styles.field}>
                  <Text style={styles.label}>{field.label}</Text>
                  {isEdit && field.key !== 'email' && field.key !== 'name' ? (
                    <TextInput
                      mode="outlined"
                      value={String(profile[field.key] || '')}
                      onChangeText={(text) => handleChange(field.key, text)}
                      style={styles.input}
                    />
                  ) : (
                    <Text style={styles.value}>{profile[field.key] || '-'}</Text>
                  )}
                </View>
              ))}
            </View>
          </ScrollView>
        );

      case 'attachments':
        return (
          <ScrollView style={styles.innerScroll}>
            <View style={styles.tabContent}>
              {profile.attachments?.length ? (
                profile.attachments.map((file, i) => (
                  <TouchableRipple key={i} style={styles.attachment}>
                    <View style={styles.attachmentRow}>
                      <Ionicons name="document-outline" size={22} color="#bfcc25" />
                      <Text style={styles.attachmentText}>{file}</Text>
                    </View>
                  </TouchableRipple>
                ))
              ) : (
                <Text>No attachments uploaded</Text>
              )}
            </View>
          </ScrollView>
        );

      case 'other':
        return (
          <ScrollView style={styles.innerScroll}>
            <View style={styles.tabContent}>
              {isEdit ? (
                <TextInput
                  mode="outlined"
                  multiline
                  value={profile.other}
                  onChangeText={(text) => handleChange('other', text)}
                  style={[styles.input, { height: hp('15%') }]}
                />
              ) : (
                <Text style={styles.value}>{profile.other || '-'}</Text>
              )}
            </View>
          </ScrollView>
        );
    }
  };

  return (
    <View style={styles.container}>
      <View>
        <Image source={CoverImage} style={styles.coverPhoto} />
        <View style={styles.profileRow}>
          <Image
            source={profile.profile_photo ? { uri: profile.profile_photo } : profileImage}
            style={styles.profilePhoto}
          />
          <Button
            mode="contained"
            icon={isEdit ? 'eye' : 'pencil'}
            style={styles.editButton}
            onPress={() => setIsEdit(!isEdit)}
            textColor="#fff"
          >
            {isEdit ? 'View' : 'Edit'}
          </Button>
        </View>
      </View>

      <View style={styles.tabsContainer}>
        {['personal', 'attachments', 'other'].map(tab => (
          <TouchableRipple
            key={tab}
            style={[styles.tabButton, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <View style={styles.tabRow}>
              <Ionicons
                name={
                  tab === 'personal'
                    ? 'person-outline'
                    : tab === 'attachments'
                    ? 'folder-outline'
                    : 'information-circle-outline'
                }
                size={18}
                color="#000"
              />
              <Text style={styles.tabText}>
                {tab === 'personal' ? 'Personal Info' : tab === 'attachments' ? 'Attachments' : 'Other Info'}
              </Text>
            </View>
          </TouchableRipple>
        ))}
      </View>

      <View style={styles.contentWrapper}>{renderContent()}</View>

      {isEdit && (
        <Button
          mode="contained"
          style={styles.saveButton}
          icon="content-save"
          onPress={handleSave}
          textColor="white"
        >
          Save
        </Button>
      )}
    </View>
  );
};

export default EditProfileScreen;


const styles = StyleSheet.create({
  
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },

  coverPhoto: { 
    width: wp('100%'), 
    height: hp('20%') 
  },

  profileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp('5%'),
    marginTop: hp('-8%'),
    marginBottom: hp('1%')
  },
  profilePhoto: {
    width: wp('30%'),
    height: hp('15%'),
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#bfcc25'
  },

  editButton: { 
    backgroundColor: 'black', 
    borderRadius: 4 
  },

  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },

  tabButton: { 
    paddingVertical: hp('1%') 
  },

  activeTab: {
    borderBottomWidth: wp('0.5%'),
    borderBottomColor: '#bfcc25'
  },

  tabRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 5 },

  tabText: {
    fontSize: hp('1.8%'),
    color: '#000',
    fontWeight: '600'
  },

  contentWrapper: { flex: 1 },
  
  innerScroll: { flex: 1 },

  tabContent: {
    paddingHorizontal: wp('6%'),
    paddingVertical: hp('1%')
  },

  field: { 
    marginBottom: hp('3%') 
  },

  label: {
    fontSize: hp('1.5%'),
    color: '#888',
    marginBottom: hp('0.5%')
  },

  value: {
    fontSize: hp('2%'),
    color: '#000'
  },

  input: {
    fontSize: hp('2%'),
    backgroundColor: '#fff'
  },

  attachment: {
    paddingVertical: hp('2.5%'),
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },

  attachmentRow: { 
    flexDirection: 'row', 
    alignItems: 'center' },

  attachmentText: {
    marginLeft: wp('3%'),
    fontSize: hp('2%'),
    color: '#000'
  },

  saveButton: {
    margin: hp('3%'),
    backgroundColor: '#bfcc25',
    borderRadius: 5,
    paddingVertical: hp('0.5%')
  }
});

