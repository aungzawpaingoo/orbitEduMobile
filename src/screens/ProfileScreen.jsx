// import React, { useState, useContext, useEffect } from 'react';
// import {
//   StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Ionicons } from '@expo/vector-icons';
// import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
// import profileImage from '../../assets/placeholderProfile.jpg';
// import { useNavigation } from '@react-navigation/native';
// import { AuthContext } from '../context/AuthContext';
// import { Portal, Dialog, Paragraph, Button, Provider as PaperProvider } from 'react-native-paper';
// import API from '../api/axios'

// const ProfileScreen = () => {
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [visible, setVisible] = useState(false);

//   const navigation = useNavigation();
//   const { logout } = useContext(AuthContext);

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   const fetchProfile = async () => {
//     try {
//       const res = await API.get('/teachers/me');
//       //console.log('ProfileData', res)

//       setProfile({
//         name: res.data.full_name || res.data.name,
//         phone: res.data.phone || '-',
//         profileImage: res.data.profile_image || null,
//         role: res.data.role,
//       });
//     } catch (err) {
//       console.error('Fetch profile error:', err);
//     } finally {
//       setLoading(false);
//     }
//   };


//   const showDialog = () => setVisible(true);
//   const hideDialog = () => setVisible(false);

//   const handleConfirmLogout = () => {
//     hideDialog();
//     logout();
//   };

//   if (loading) {
//     return (
//       <View style={styles.centered}>
//         <ActivityIndicator size="large" color="#4F46E5" />
//       </View>
//     );
//   }

//   return (
//     <PaperProvider>
//       <View style={styles.container}>
//         <View style={styles.headerRow}>
//           <View style={styles.profileInfo}>
//             <Image
//               // source={
//               //   profile?.profileImage
//               //     ? { uri: profile.profileImage }
//               //     : profileImage
//               // }
//               source={{uri:'https://static.vecteezy.com/system/resources/thumbnails/069/689/221/small/a-man-with-glasses-sitting-at-a-desk-in-an-office-free-photo.jpeg'}}
//               style={styles.avatar}
//             />
//             <View style={styles.headerText}>
//               <Text style={styles.name}>{profile.name}</Text>
//               <Text style={styles.email}>{profile.role}</Text>
//             </View>
//           </View>

//           <TouchableOpacity onPress={() => navigation.navigate('EditProfile')} style={styles.editButton} disabled>
//             <Ionicons name="information-circle-outline" size={wp('5.5%')} color="white" />
//             <Text style={styles.editText}>Details</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={styles.menu}>

//         { profile.role === "Clerk" ? 

//          <MenuItem
//             icon="people-circle-outline"
//             title="My Assigned Classes"
//             subtitle="View your assigned classes"
//             onPress={() => navigation.navigate('MyClass')}
//           />
//           :
//          <MenuItem
//             icon="school-outline"
//             title="My Classes"
//             subtitle="View your assigned classes"
//             onPress={() => navigation.navigate('MyClass')}
//           />
        
//         }


//           <MenuItem
//             icon="time-outline"
//             title="Attendance Logs"
//             subtitle="Daily and monthly attendance"
//             onPress={() => navigation.navigate('AttendanceLogs')}
//           />
//           <MenuItem
//             icon="wallet-outline"
//             title="Employement Contract & Salary"
//             subtitle="Employement info and salary history"
//             onPress={() => navigation.navigate('SalaryAccount')}
//           />
//           <MenuItem
//             icon="document-text-outline"
//             title="Policies"
//             subtitle="View school rules and guidelines"
//             onPress={() => navigation.navigate('Policies')}
//           />
//           <MenuItem
//             icon="briefcase-outline"
//             title="Job Activities"
//             subtitle="Track your assigned tasks"
//             onPress={() => navigation.navigate('JobActivities')}
//           />
//           <MenuItem
//             icon="log-out-outline"
//             title="Log Out"
//             subtitle="Sign out from the app"
//             logout
//             onPress={showDialog}
//           />
//         </View>

//         <Portal>
//           <Dialog visible={visible} onDismiss={hideDialog} style={styles.dialog}>
//             <Dialog.Title style={styles.dialogTitle}>Confirm Logout</Dialog.Title>
//             <Dialog.Content>
//               <Paragraph style={styles.dialogBody}>Are you sure you want to logout?</Paragraph>
//             </Dialog.Content>
//             <Dialog.Actions>
//               <Button onPress={hideDialog} textColor='#bfcc25'>Cancel</Button>
//               <Button onPress={handleConfirmLogout} textColor='#bfcc25'>Logout</Button>
//             </Dialog.Actions>
//           </Dialog>
//         </Portal>
//       </View>
//     </PaperProvider>
//   );
// };

// const MenuItem = ({ icon, title, subtitle, logout = false, onPress }) => (
//   <TouchableOpacity style={styles.menuItem} onPress={onPress}>
//     <Ionicons name={icon} size={wp('5.5%')} color={logout ? 'red' : '#bfcc25'} />
//     <View style={styles.menuTextContainer}>
//       <Text style={[styles.menuTitle, logout && { color: 'red' }]}>{title}</Text>
//       {!logout && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
//     </View>
//   </TouchableOpacity>
// );

// export default ProfileScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'white',
//     paddingHorizontal: wp('4%'),
//     paddingTop: hp('3.5%'),
//   },
//   centered: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   avatar: {
//     width: wp('15%'),
//     height: wp('15%'),
//     borderRadius: wp('7.5%'),
//     backgroundColor: '#f3f4f6',
//     borderColor: '#bfcc25',
//     borderWidth: 0.5,
//   },
//   headerText: {
//     marginLeft: wp('3%'),
//   },
//   name: {
//     fontSize: hp('2%'),
//     fontWeight: '600',
//     color: '#111827',
//   },
//   email: {
//     fontSize: wp('3.3%'),
//     color: '#6B7280',
//     marginTop: hp('0.5%'),
//   },
//   menu: {
//     marginTop: 0,
//   },
//   menuItem: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     paddingVertical: hp('2.5%'),
//     borderBottomWidth: 1,
//     borderColor: '#E5E7EB',
//     backgroundColor: 'white',
//   },
//   menuTextContainer: {
//     marginLeft: wp('3%'),
//     flex: 1,
//   },
//   menuTitle: {
//     fontSize: wp('4%'),
//     fontWeight: '600',
//     color: '#1F2937',
//   },
//   menuSubtitle: {
//     fontSize: wp('3.3%'),
//     color: '#6B7280',
//     marginTop: hp('0.3%'),
//   },
//   headerRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: hp('2%'),
//     borderBottomWidth: 0,
//     borderColor: '#E5E7EB',
//     paddingBottom: hp('2%'),
//   },
//   profileInfo: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   editButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: wp('1.5%'),
//     backgroundColor: '#bfcc25',
//     paddingHorizontal: wp('3.5%'),
//     paddingVertical: hp('1%'),
//     borderRadius: wp('1.2%'),
//   },
//   editText: {
//     color: 'white',
//     fontWeight: '500',
//     fontSize: wp('3.5%'),
//   },
//   dialog: {
//     backgroundColor: 'white',
//     borderRadius: hp('1.2%'),
//   },
//   dialogTitle: {
//     fontSize: wp('5%'),
//     fontWeight: '800',
//   },
//   dialogBody: {
//     fontSize: wp('4%'),
//     fontWeight: '400',
//   }
// });






import React, { useState, useContext, useEffect } from 'react';
import {
  StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import profileImage from '../../assets/placeholderProfile.jpg';
import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../context/AuthContext';
import { Portal, Dialog, Paragraph, Button, Provider as PaperProvider } from 'react-native-paper';

// Dummy profile data for teachers and clerks
const dummyProfiles = {
  'teacher1': {
    full_name: 'John Smith',
    name: 'John Smith',
    phone: '+1234567890',
    profile_image: null,
    role: 'Teacher',
  },
  'teacher2': {
    full_name: 'Sarah Johnson',
    name: 'Sarah Johnson',
    phone: '+1234567891',
    profile_image: null,
    role: 'Teacher',
  },
  'clerk1': {
    full_name: 'Michael Brown',
    name: 'Michael Brown',
    phone: '+1234567892',
    profile_image: null,
    role: 'Clerk',
  }
};

const ProfileScreen = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);

  const navigation = useNavigation();
  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Get profile from dummy data based on username from AuthContext
      const profileData = dummyProfiles[user?.username] || dummyProfiles.teacher1;
      
      setProfile({
        name: profileData.full_name || profileData.name,
        phone: profileData.phone || '-',
        profileImage: profileData.profile_image || null,
        role: profileData.role,
      });
      
      console.log('ProfileData', profileData);
    } catch (err) {
      console.error('Fetch profile error:', err);
    } finally {
      setLoading(false);
    }
  };

  const showDialog = () => setVisible(true);
  const hideDialog = () => setVisible(false);

  const handleConfirmLogout = () => {
    hideDialog();
    logout();
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  return (
    <PaperProvider>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <View style={styles.profileInfo}>
            <Image
              // source={
              //   profile?.profileImage
              //     ? { uri: profile.profileImage }
              //     : profileImage
              // }
              source={{uri:'https://static.vecteezy.com/system/resources/thumbnails/069/689/221/small/a-man-with-glasses-sitting-at-a-desk-in-an-office-free-photo.jpeg'}}
              style={styles.avatar}
            />
            <View style={styles.headerText}>
              <Text style={styles.name}>{profile.name}</Text>
              <Text style={styles.email}>{profile.role}</Text>
            </View>
          </View>

          <TouchableOpacity onPress={() => navigation.navigate('EditProfile')} style={styles.editButton} disabled>
            <Ionicons name="information-circle-outline" size={wp('5.5%')} color="white" />
            <Text style={styles.editText}>Details</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.menu}>

        { profile.role === "Clerk" ? 

         <MenuItem
            icon="people-circle-outline"
            title="My Assigned Classes"
            subtitle="View your assigned classes"
            onPress={() => navigation.navigate('MyClass')}
          />
          :
         <MenuItem
            icon="school-outline"
            title="My Classes"
            subtitle="View your assigned classes"
            onPress={() => navigation.navigate('MyClass')}
          />
        
        }


          <MenuItem
            icon="time-outline"
            title="Attendance Logs"
            subtitle="Daily and monthly attendance"
            onPress={() => navigation.navigate('AttendanceLogs')}
          />
          <MenuItem
            icon="wallet-outline"
            title="Employement Contract & Salary"
            subtitle="Employement info and salary history"
            onPress={() => navigation.navigate('SalaryAccount')}
          />
          <MenuItem
            icon="document-text-outline"
            title="Policies"
            subtitle="View school rules and guidelines"
            onPress={() => navigation.navigate('Policies')}
          />
          <MenuItem
            icon="briefcase-outline"
            title="Job Activities"
            subtitle="Track your assigned tasks"
            onPress={() => navigation.navigate('JobActivities')}
          />
          <MenuItem
            icon="log-out-outline"
            title="Log Out"
            subtitle="Sign out from the app"
            logout
            onPress={showDialog}
          />
        </View>

        <Portal>
          <Dialog visible={visible} onDismiss={hideDialog} style={styles.dialog}>
            <Dialog.Title style={styles.dialogTitle}>Confirm Logout</Dialog.Title>
            <Dialog.Content>
              <Paragraph style={styles.dialogBody}>Are you sure you want to logout?</Paragraph>
            </Dialog.Content>
            <Dialog.Actions>
              <Button onPress={hideDialog} textColor='#bfcc25'>Cancel</Button>
              <Button onPress={handleConfirmLogout} textColor='#bfcc25'>Logout</Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
      </View>
    </PaperProvider>
  );
};

const MenuItem = ({ icon, title, subtitle, logout = false, onPress }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <Ionicons name={icon} size={wp('5.5%')} color={logout ? 'red' : '#bfcc25'} />
    <View style={styles.menuTextContainer}>
      <Text style={[styles.menuTitle, logout && { color: 'red' }]}>{title}</Text>
      {!logout && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
    </View>
  </TouchableOpacity>
);

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: wp('4%'),
    paddingTop: hp('3.5%'),
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: wp('15%'),
    height: wp('15%'),
    borderRadius: wp('7.5%'),
    backgroundColor: '#f3f4f6',
    borderColor: '#bfcc25',
    borderWidth: 0.5,
  },
  headerText: {
    marginLeft: wp('3%'),
  },
  name: {
    fontSize: hp('2%'),
    fontWeight: '600',
    color: '#111827',
  },
  email: {
    fontSize: wp('3.3%'),
    color: '#6B7280',
    marginTop: hp('0.5%'),
  },
  menu: {
    marginTop: 0,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: hp('2.5%'),
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: 'white',
  },
  menuTextContainer: {
    marginLeft: wp('3%'),
    flex: 1,
  },
  menuTitle: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: '#1F2937',
  },
  menuSubtitle: {
    fontSize: wp('3.3%'),
    color: '#6B7280',
    marginTop: hp('0.3%'),
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp('2%'),
    borderBottomWidth: 0,
    borderColor: '#E5E7EB',
    paddingBottom: hp('2%'),
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('1.5%'),
    backgroundColor: '#bfcc25',
    paddingHorizontal: wp('3.5%'),
    paddingVertical: hp('1%'),
    borderRadius: wp('1.2%'),
  },
  editText: {
    color: 'white',
    fontWeight: '500',
    fontSize: wp('3.5%'),
  },
  dialog: {
    backgroundColor: 'white',
    borderRadius: hp('1.2%'),
  },
  dialogTitle: {
    fontSize: wp('5%'),
    fontWeight: '800',
  },
  dialogBody: {
    fontSize: wp('4%'),
    fontWeight: '400',
  }
});