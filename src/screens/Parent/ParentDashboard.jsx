
// import React, { useEffect, useState, useCallback, useContext } from 'react';
// import { StyleSheet, Text, View, TouchableOpacity, Image, Alert, StatusBar } from 'react-native';
// import * as Location from 'expo-location';
// import { Ionicons } from '@expo/vector-icons';
// import { AnimatedCircularProgress } from 'react-native-circular-progress';
// import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
// import { useFocusEffect, useNavigation } from '@react-navigation/native';
// import API from '../../api/axios';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { AuthContext } from '../../context/AuthContext';
// import { ProgressChart } from 'react-native-chart-kit';

// const ParentDashboard = () => {
//   const [profileData, setProfileData] = useState(null);
//   const [locationName, setLocationName] = useState('Fetching location...');
//   const [coords, setCoords] = useState(null);
//   const [progress, setProgress] = useState(0);
//   const [greeting, setGreeting] = useState('');
//   const [attendance, setAttendance] = useState(null);

//   const [selectedStudent, setSelectedStudent] = useState('Leo');

// const students = [
//   { 
//     id: 1, 
//     name: 'Leo', 
//     grade: 'Grade 2', 
//     image: { uri: 'https://media.istockphoto.com/id/1399611777/photo/portrait-of-a-smiling-little-brown-haired-boy-looking-at-the-camera-happy-kid-with-good.jpg?s=612x612&w=0&k=20&c=qZ63xODwrnc81wKK0dwc3tOEf2lghkQQKmotbF11q7Q=' } 
//   },
//   { 
//     id: 2, 
//     name: 'Mia', 
//     grade: 'Grade K', 
//     image: { uri: 'https://static.vecteezy.com/system/resources/thumbnails/069/394/382/small/joyful-asian-girl-with-ponytails-laughing-resting-chin-on-hands-white-background-free-photo.jpg' } 
//   },
//   { 
//     id: 3, 
//     name: 'Baby Alex', 
//     grade: 'Nursery', 
//     image: { uri: 'https://t3.ftcdn.net/jpg/02/84/51/00/360_F_284510053_9EA7vNLlgeZajPOMzaToA8gAOqgDWDtW.jpg' } 
//   },
// ];

//   const navigation = useNavigation();
//   const { user } = useContext(AuthContext);

//   // 0️⃣ Guard for user loading
//   if (!user) {
//     return (
//       <SafeAreaView style={styles.container}>
//         <Text style={{ textAlign: 'center', marginTop: 50 }}>Loading user...</Text>
//       </SafeAreaView>
//     );
//   }

//   const role = user.role?.toLowerCase() || '';
//   const isClerk = role === 'clerk';

//   // 1️⃣ Get location
//   useEffect(() => {
//     (async () => {
//       let { status } = await Location.requestForegroundPermissionsAsync();
//       if (status !== 'granted') {
//         setLocationName('Permission denied');
//         return;
//       }
//       let loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
//       setCoords(loc.coords);
//       let reverseGeocode = await Location.reverseGeocodeAsync(loc.coords);
//       const address = reverseGeocode[0];
//       const name = `${address?.name || ''}, ${address?.city || ''}`;
//       setLocationName(name);
//     })();
//   }, []);

//   // 2️⃣ Progress logic
//   useEffect(() => {
//     const interval = setInterval(() => {
//       const now = new Date();
//       const hour = now.getHours();
//       const minute = now.getMinutes();
//       const clockInHour = 9;
//       const clockOutHour = 17;
//       const totalMinutes = (clockOutHour - clockInHour) * 60;
//       const elapsedMinutes = (hour - clockInHour) * 60 + minute;
//       const percentage = Math.max(0, Math.min(100, (elapsedMinutes / totalMinutes) * 100));
//       setProgress(percentage);
//     }, 1000);
//     return () => clearInterval(interval);
//   }, []);

//   // 3️⃣ Fetch profile & attendance
//   useFocusEffect(
//     useCallback(() => {
//       const fetchData = async () => {
//         try {
//           const profileEndpoint = isClerk ? '/profile/me' : '/teachers/me';
//           const res = await API.get(profileEndpoint);
//           setProfileData(res.data);
//           console.log('Profile', res.data);

//           const todayStr = new Date().toISOString().split('T')[0];
//           const attendanceFor = isClerk ? 'Clerk' : 'Teacher';
//           const historyRes = await API.get(
//             `/attendance?attendance_for=${attendanceFor}&start_date=${todayStr}&end_date=${todayStr}`
//           );
//           setAttendance(historyRes.data?.[0] || null);
//         } catch (error) {
//           console.log('Error fetching data:', error);
//         }
//       };
//       fetchData();
//     }, [isClerk])
//   );

//   // 4️⃣ Greeting
//   useEffect(() => {
//     const now = new Date();
//     const hour = now.getHours();
//     if (hour < 12) setGreeting('Good morning');
//     else if (hour < 18) setGreeting('Good afternoon');
//     else setGreeting('Good evening');
//   }, []);

//   // 5️⃣ Check-in / Check-out
//   const handleCheck = async () => {
//     if (!coords) {
//       Alert.alert('Location Required', 'Please wait while we fetch your GPS location.');
//       return;
//     }
//     // if (!profileData?.branch_id || !profileData?.organization_id) {
//     //   Alert.alert('Loading', 'Please wait — profile is still loading.');
//     //   return;
//     // }

//     try {
//       const now = new Date();
//       const formatToMySQLTime = (date) => {
//         const h = String(date.getHours()).padStart(2, '0');
//         const m = String(date.getMinutes()).padStart(2, '0');
//         const s = String(date.getSeconds()).padStart(2, '0');
//         return `${h}:${m}:${s}`;
//       };

//       const attendanceFor = isClerk ? 'Clerk' : 'Teacher';

//       if (!attendance?.check_in_time) {
//         const payload = {
//           attendance_for: attendanceFor,
//           user_id: profileData.user_id,
//           branch_id: profileData.branch_id || user.branch_id,
//           organization_id: profileData.organization_id || user.organization_id,
//           school_id: profileData.branch_id || user.branch_id,
//           status: 'Present',
//           source: 'Mobile App',
//           check_in_time: formatToMySQLTime(now),
//           check_in_location: `${coords.latitude},${coords.longitude}`,
//         };
//         await API.post('/attendance', payload);
//       } else if (attendance?.check_in_time && !attendance?.check_out_time) {
//         if (!attendance.id) {
//           Alert.alert('Error', 'Attendance ID missing. Cannot check-out.');
//           return;
//         }
//         const payload = {
//           check_out_time: formatToMySQLTime(now),
//           check_out_location: `${coords.latitude},${coords.longitude}`,
//         };
//         await API.put(`/attendance/${attendance.id}`, payload);
//       }

//       const todayStr = new Date().toISOString().split('T')[0];
//       const historyRes = await API.get(
//         `/attendance?attendance_for=${attendanceFor}&start_date=${todayStr}&end_date=${todayStr}`
//       );
//       setAttendance(historyRes.data?.[0] || null);
//     } catch (error) {
//       const msg = error.response?.data?.message || 'Failed to record attendance.';
//       Alert.alert('Error', msg);
//       console.log('Attendance error:', error);
//     }
//   };

//   // 6️⃣ Time formatter
//   const formatTime = (timeString) => {
//     if (!timeString) return '--:--';
//     try {
//       let date;
//       if (timeString.includes('-')) date = new Date(timeString);
//       else {
//         const [hours, minutes] = timeString.split(':');
//         date = new Date();
//         date.setHours(parseInt(hours));
//         date.setMinutes(parseInt(minutes));
//       }
//       let h = date.getHours();
//       const m = String(date.getMinutes()).padStart(2, '0');
//       const ampm = h >= 12 ? 'PM' : 'AM';
//       h = h % 12 || 12;
//       return `${h}:${m} ${ampm}`;
//     } catch {
//       return timeString;
//     }
//   };

//   if (!profileData) {
//     return (
//       <SafeAreaView style={styles.container}>
//         <Text style={{ textAlign: 'center', marginTop: 50 }}>Loading profile...</Text>
//       </SafeAreaView>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar backgroundColor="#bfcc25" barStyle="light-content" />

//       <TouchableOpacity style={styles.profileContainer}>
//         <Image
//           source={{
//             uri: profileData.profileImage
//              ? `http://192.168.100.72:5000/uploads/${profileData.profileImage.replace(/\\/g, '/')}`
                //  : 'https://media.istockphoto.com/id/1589605653/photo/smile-selfie-and-mother-with-child-on-a-bed-hug-love-and-bonding-in-their-home-together.jpg?s=612x612&w=0&k=20&c=kFDpOCJD7yK281c7PMtQdtf6Dy00jcgnAwNamOLv07U='
//           }}
//           style={styles.avatar}
//         />
//         <View>
//           <Text style={styles.name}>{profileData.name}</Text>
//           <Text style={styles.role}>{profileData.role}</Text>
//         </View>
//       </TouchableOpacity>

//       <Text style={styles.greetingText}>
//         {greeting}, {profileData.name || user.username}!
//       </Text>

//       {/* Student Selection Row */}
// <View style={styles.studentRow}>
//   {students.map((student) => (
//     <TouchableOpacity 
//       key={student.id} 
//       onPress={() => setSelectedStudent(student.name)}
//       style={styles.studentItem}
//     >
//       <View style={[
//         styles.imageCircle, 
//         selectedStudent === student.name && styles.activeImageCircle
//       ]}>
//         <Image source={student.image} style={styles.studentImage} />
//       </View>
//       <Text style={styles.studentNameText}>{`${student.name} - ${student.grade}`}</Text>
//     </TouchableOpacity>
//   ))}
// </View>

// {/* Attendance Circular Progress */}
// <View style={styles.progressContainer}>
//   <AnimatedCircularProgress
//     size={wp('50%')}
//     width={wp('2%')} // Made slightly thicker to match image
//     fill={50} // This would be your attendance percentage variable
//     tintColor="#bfcc25"
//     backgroundColor="#f2f2f2"
//     rotation={0}
//     lineCap="round"
//   >
//     {() => (
//       <View style={styles.innerCircle}>
//         <Text style={styles.percentageText}>92%</Text>
//         <Text style={styles.attendanceLabel}>Attendance</Text>
//         <View style={styles.statusBadge}>
//           <Ionicons name="checkmark-circle" size={wp('5%')} color="#bfcc25" />
//           <Text style={styles.statusText}>On Track</Text>
//         </View>
//       </View>
//     )}
//   </AnimatedCircularProgress>
// </View>

//       <Text style={styles.locationText}>
//         <Ionicons name="location" size={wp('4%')} color="red" /> {locationName}
//       </Text>

//       <View style={styles.bottomContainer}>
//         <View style={styles.activityCard}>
//           <Text style={styles.cardTime}>09:00 AM</Text>
//           <Text style={styles.cardLabel}>Check-in</Text>
//         </View>
//         <View style={styles.activityCard}>
//           <Text style={styles.cardTime}>05:00 PM</Text>
//           <Text style={styles.cardLabel}>Check-out</Text>
//         </View>
//         <View style={styles.activityCard}>
//           <Text style={styles.cardTime}>
//             20 Mins
//           </Text>
//           <Text style={styles.cardLabel}>Late By</Text>
//         </View>
//       </View>

//       {/* Navigation cards */}
//       <View style={styles.navigationCards}>
//         <TouchableOpacity
//           style={styles.navCard}
//           onPress={() => navigation.navigate('ExamReport')}
//         >
//           <Ionicons name="reader-outline" size={wp('6.5%')} color="#bfcc25" />
//           <Text style={styles.navCardText}>Exam Results</Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={styles.navCard}
//           onPress={() => navigation.navigate('ContactList')}
//         >
//           <Ionicons name="people-outline" size={wp('6.5%')} color="#bfcc25" />
//           <Text style={styles.navCardText}>School Contact</Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={styles.navCard}
//           onPress={() => navigation.navigate('ClassSchedule')}
//         >
//           <Ionicons
//             name={isClerk ? 'cash-outline' : 'book-outline'}
//             size={wp('6.5%')}
//             color="#bfcc25"
//           />
//           <Text style={styles.navCardText}>
//             {'Class Schedules'}
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// };

// export default ParentDashboard;




// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'white',
//     alignItems: 'center',
//     paddingHorizontal: wp('4%'),
//     paddingTop: hp('2%'),
//   },
//   profileContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     alignSelf: 'flex-start',
//     marginBottom: hp('3%'),
//     gap: wp('3%'),
//   },
//   avatar: {
//     width: wp('13%'),
//     height: wp('13%'),
//     borderRadius: wp('100%'),
//     borderColor: 'lightgray',
//     borderWidth: 2,
//     backgroundColor: '#f0f0f0'
//   },
//   name: {
//     fontSize: wp('4.5%'),
//     fontWeight: '700',
//     color: '#111827',
//   },
//   role: {
//     fontSize: wp('3.2%'),
//     color: '#6B7280',
//   },
//   greetingText: {
//     fontSize: wp('4.1%'),
//     fontWeight: '700',
//     color: 'black',
//     marginBottom:hp('2%')
//   },
//   progressContainer: {
//     marginVertical: hp('4%'),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   innerCircle: {
//     width: wp('35%'),
//     height: wp('35%'),
//     borderRadius: wp('17.5%'),
//     backgroundColor: '#f0f4f8',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   clockText: {
//     fontSize: wp('4%'),
//     fontWeight: '600',
//     marginTop: hp('1%'),
//     color: 'black',
//   },
//   locationText: {
//     fontSize: wp('4%'),
//     color: 'black',
//     fontWeight: '500',
//     marginBottom: hp('2.5%'),
//   },
//   shiftLable: {
//     fontSize: wp('3.8%'),
//     color: '#bfcc25',
//     fontWeight: '700',
//     marginTop: hp('1.5%')
//   },
//   bottomContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     width: '100%',
//     marginBottom: hp('1%'),
//     paddingHorizontal: wp('3%'),
//   },
//   activityCard: {
//     backgroundColor: 'white',
//     borderRadius: wp('3%'),
//     paddingVertical: hp('2%'),
//     paddingHorizontal: wp('1%'),
//     alignItems: 'center',
//     flex: 1,
//     marginHorizontal: wp('1%'),
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 0,
//   },
//   cardTime: {
//     fontSize: wp('3.8%'),
//     fontWeight: '900',
//     color: '#111827',
//   },
//   cardLabel: {
//     fontSize: wp('3.3%'),
//     color: '#bfcc25',
//     fontWeight: '600',
//     marginTop: hp('0.5%'),
//   },
//   navigationCards: {
//     width: '100%',
//     paddingHorizontal: wp('2%'),
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: hp('1%'),
//   },
//   navCard: {
//     backgroundColor: '#f8f9f9ff',
//     paddingVertical: hp('1%'),
//     paddingHorizontal: wp('3%'),
//     borderRadius: wp('1.5%'),
//     alignItems: 'center',
//     flex: 1,
//     marginHorizontal: wp('1%'),
//   },
//   navCardText: {
//     fontSize: hp('1.5%'),
//     color: 'black',
//     marginTop: hp('0.5%'),
//     textAlign: 'center',
//     fontWeight: '600',
//   },
  
//   studentRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     paddingVertical: hp('0.3%'),
//     width: '100%',
//   },
//   studentItem: {
//     alignItems: 'center',
//   },
//   imageCircle: {
//     width: wp('18%'),
//     height: wp('18%'),
//     borderRadius: wp('9%'),
//     borderWidth: 2,
//     borderColor: '#E5E7EB',
//     padding: 2,
//     marginBottom: 8,
//     overflow: 'hidden',
//   },
//   activeImageCircle: {
//     borderColor: '#bfcc25', // Highlight color for selected student
//   },
//   studentImage: {
//     width: '100%',
//     height: '100%',
//     borderRadius: wp('9%'),
//   },
//   studentNameText: {
//     fontSize: wp('3%'),
//     fontWeight: '600',
//     color: '#333',
//   },

//   // Progress Container Styles
//   progressContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginVertical: 20,
//   },
//   innerCircle: {
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   percentageText: {
//     fontSize: hp('4%'),
//     fontWeight: 'bold',
//     color: '#111827',
//   },
//   attendanceLabel: {
//     fontSize: hp('2%'),
//     fontWeight: '700',
//     color: '#374151',
//     marginTop: -5,
//   },
//   statusBadge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   statusText: {
//     fontSize: wp('4%'),
//     color: '#bfcc25',
//     fontWeight: '600',
//     marginLeft: 5,
//   },
// })







import React, { useEffect, useState, useCallback, useContext } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, Alert, StatusBar } from 'react-native';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../../context/AuthContext';

const ParentDashboard = () => {
  const [profileData, setProfileData] = useState(null);
  const [locationName, setLocationName] = useState('Fetching location...');
  const [coords, setCoords] = useState(null);
  const [progress, setProgress] = useState(0);
  const [greeting, setGreeting] = useState('');
  const [attendance, setAttendance] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState('Leo');

  const students = [
    { 
      id: 1, 
      name: 'Leo', 
      grade: 'Grade 2', 
      image: { uri: 'https://media.istockphoto.com/id/1399611777/photo/portrait-of-a-smiling-little-brown-haired-boy-looking-at-the-camera-happy-kid-with-good.jpg?s=612x612&w=0&k=20&c=qZ63xODwrnc81wKK0dwc3tOEf2lghkQQKmotbF11q7Q=' } 
    },
    { 
      id: 2, 
      name: 'Mia', 
      grade: 'Grade K', 
      image: { uri: 'https://static.vecteezy.com/system/resources/thumbnails/069/394/382/small/joyful-asian-girl-with-ponytails-laughing-resting-chin-on-hands-white-background-free-photo.jpg' } 
    },
    { 
      id: 3, 
      name: 'Baby Alex', 
      grade: 'Nursery', 
      image: { uri: 'https://t3.ftcdn.net/jpg/02/84/51/00/360_F_284510053_9EA7vNLlgeZajPOMzaToA8gAOqgDWDtW.jpg' } 
    },
  ];

  const navigation = useNavigation();
  const { user } = useContext(AuthContext);

  // Dummy data for profile
  const dummyProfileData = {
    name: 'Sarah Johnson',
    role: 'Parent',
    user_id: 101,
    branch_id: 1,
    organization_id: 1,
    profileImage: null,
    username: 'sarah_j'
  };

  // Dummy data for attendance
  const dummyAttendance = {
    id: 1,
    check_in_time: '09:00:00',
    check_out_time: null,
    status: 'Present'
  };

  // 0️⃣ Guard for user loading - using dummy user if not present
  const currentUser = user || {
    role: 'parent',
    username: 'sarah_j',
    branch_id: 1,
    organization_id: 1
  };

  const role = currentUser.role?.toLowerCase() || 'parent';
  const isClerk = role === 'clerk';

  // Set dummy profile data immediately
  useEffect(() => {
    setProfileData(dummyProfileData);
    setAttendance(dummyAttendance);
  }, []);

  // 1️⃣ Get location
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationName('Permission denied');
        return;
      }
      let loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      setCoords(loc.coords);
      let reverseGeocode = await Location.reverseGeocodeAsync(loc.coords);
      const address = reverseGeocode[0];
      const name = `${address?.name || ''}, ${address?.city || ''}`;
      setLocationName(name);
    })();
  }, []);

  // 2️⃣ Progress logic
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const hour = now.getHours();
      const minute = now.getMinutes();
      const clockInHour = 9;
      const clockOutHour = 17;
      const totalMinutes = (clockOutHour - clockInHour) * 60;
      const elapsedMinutes = (hour - clockInHour) * 60 + minute;
      const percentage = Math.max(0, Math.min(100, (elapsedMinutes / totalMinutes) * 100));
      setProgress(percentage);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // 4️⃣ Greeting
  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  // 5️⃣ Check-in / Check-out (simulated with dummy data)
  const handleCheck = async () => {
    if (!coords) {
      Alert.alert('Location Required', 'Please wait while we fetch your GPS location.');
      return;
    }

    // Simulate check-in/check-out
    if (!attendance?.check_in_time) {
      Alert.alert('Success', 'Check-in recorded successfully!');
      setAttendance({
        ...dummyAttendance,
        check_in_time: new Date().toLocaleTimeString()
      });
    } else if (attendance?.check_in_time && !attendance?.check_out_time) {
      Alert.alert('Success', 'Check-out recorded successfully!');
      setAttendance({
        ...dummyAttendance,
        check_in_time: attendance.check_in_time,
        check_out_time: new Date().toLocaleTimeString()
      });
    }
  };

  // 6️⃣ Time formatter
  const formatTime = (timeString) => {
    if (!timeString) return '--:--';
    try {
      let date;
      if (timeString.includes('-')) date = new Date(timeString);
      else {
        const [hours, minutes] = timeString.split(':');
        date = new Date();
        date.setHours(parseInt(hours));
        date.setMinutes(parseInt(minutes));
      }
      let h = date.getHours();
      const m = String(date.getMinutes()).padStart(2, '0');
      const ampm = h >= 12 ? 'PM' : 'AM';
      h = h % 12 || 12;
      return `${h}:${m} ${ampm}`;
    } catch {
      return timeString;
    }
  };

  if (!profileData) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ textAlign: 'center', marginTop: 50 }}>Loading profile...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#bfcc25" barStyle="light-content" />

      <TouchableOpacity style={styles.profileContainer}>
        <Image
          source={{
            uri: 'https://media.istockphoto.com/id/1589605653/photo/smile-selfie-and-mother-with-child-on-a-bed-hug-love-and-bonding-in-their-home-together.jpg?s=612x612&w=0&k=20&c=kFDpOCJD7yK281c7PMtQdtf6Dy00jcgnAwNamOLv07U='
          }}
          style={styles.avatar}
        />
        <View>
          <Text style={styles.name}>{profileData.name}</Text>
          <Text style={styles.role}>{profileData.role}</Text>
        </View>
      </TouchableOpacity>

      <Text style={styles.greetingText}>
        {greeting}, {profileData.name}!
      </Text>

      {/* Student Selection Row */}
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
              <Image source={student.image} style={styles.studentImage} />
            </View>
            <Text style={styles.studentNameText}>{`${student.name} - ${student.grade}`}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Attendance Circular Progress */}
      <View style={styles.progressContainer}>
        <AnimatedCircularProgress
          size={wp('50%')}
          width={wp('2%')}
          fill={92}
          tintColor="#bfcc25"
          backgroundColor="#f2f2f2"
          rotation={0}
          lineCap="round"
        >
          {() => (
            <View style={styles.innerCircle}>
              <Text style={styles.percentageText}>92%</Text>
              <Text style={styles.attendanceLabel}>Attendance</Text>
              <View style={styles.statusBadge}>
                <Ionicons name="checkmark-circle" size={wp('5%')} color="#bfcc25" />
                <Text style={styles.statusText}>On Track</Text>
              </View>
            </View>
          )}
        </AnimatedCircularProgress>
      </View>

      <Text style={styles.locationText}>
        <Ionicons name="location" size={wp('4%')} color="red" /> {locationName}
      </Text>

      <View style={styles.bottomContainer}>
        <View style={styles.activityCard}>
          <Text style={styles.cardTime}>09:00 AM</Text>
          <Text style={styles.cardLabel}>Check-in</Text>
        </View>
        <View style={styles.activityCard}>
          <Text style={styles.cardTime}>05:00 PM</Text>
          <Text style={styles.cardLabel}>Check-out</Text>
        </View>
        <View style={styles.activityCard}>
          <Text style={styles.cardTime}>20 Mins</Text>
          <Text style={styles.cardLabel}>Late By</Text>
        </View>
      </View>

      {/* Navigation cards */}
      <View style={styles.navigationCards}>
        <TouchableOpacity
          style={styles.navCard}
          onPress={() => navigation.navigate('ExamReport')}
        >
          <Ionicons name="reader-outline" size={wp('6.5%')} color="#bfcc25" />
          <Text style={styles.navCardText}>Exam Results</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navCard}
          onPress={() => navigation.navigate('ContactList')}
        >
          <Ionicons name="people-outline" size={wp('6.5%')} color="#bfcc25" />
          <Text style={styles.navCardText}>School Contact</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navCard}
          onPress={() => navigation.navigate('ClassSchedule')}
        >
          <Ionicons
            name={isClerk ? 'cash-outline' : 'book-outline'}
            size={wp('6.5%')}
            color="#bfcc25"
          />
          <Text style={styles.navCardText}>Class Schedules</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ParentDashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    paddingHorizontal: wp('4%'),
    paddingTop: hp('2%'),
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: hp('3%'),
    gap: wp('3%'),
  },
  avatar: {
    width: wp('13%'),
    height: wp('13%'),
    borderRadius: wp('100%'),
    borderColor: 'lightgray',
    borderWidth: 2,
    backgroundColor: '#f0f0f0'
  },
  name: {
    fontSize: wp('4.5%'),
    fontWeight: '700',
    color: '#111827',
  },
  role: {
    fontSize: wp('3.2%'),
    color: '#6B7280',
  },
  greetingText: {
    fontSize: wp('4.1%'),
    fontWeight: '700',
    color: 'black',
    marginBottom: hp('2%')
  },
  progressContainer: {
    marginVertical: hp('4%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    width: wp('35%'),
    height: wp('35%'),
    borderRadius: wp('17.5%'),
    backgroundColor: '#f0f4f8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clockText: {
    fontSize: wp('4%'),
    fontWeight: '600',
    marginTop: hp('1%'),
    color: 'black',
  },
  locationText: {
    fontSize: wp('4%'),
    color: 'black',
    fontWeight: '500',
    marginBottom: hp('2.5%'),
  },
  shiftLable: {
    fontSize: wp('3.8%'),
    color: '#bfcc25',
    fontWeight: '700',
    marginTop: hp('1.5%')
  },
  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: hp('1%'),
    paddingHorizontal: wp('3%'),
  },
  activityCard: {
    backgroundColor: 'white',
    borderRadius: wp('3%'),
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('1%'),
    alignItems: 'center',
    flex: 1,
    marginHorizontal: wp('1%'),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 0,
  },
  cardTime: {
    fontSize: wp('3.8%'),
    fontWeight: '900',
    color: '#111827',
  },
  cardLabel: {
    fontSize: wp('3.3%'),
    color: '#bfcc25',
    fontWeight: '600',
    marginTop: hp('0.5%'),
  },
  navigationCards: {
    width: '100%',
    paddingHorizontal: wp('2%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('1%'),
  },
  navCard: {
    backgroundColor: '#f8f9f9ff',
    paddingVertical: hp('1%'),
    paddingHorizontal: wp('3%'),
    borderRadius: wp('1.5%'),
    alignItems: 'center',
    flex: 1,
    marginHorizontal: wp('1%'),
  },
  navCardText: {
    fontSize: hp('1.5%'),
    color: 'black',
    marginTop: hp('0.5%'),
    textAlign: 'center',
    fontWeight: '600',
  },
  
  studentRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: hp('0.3%'),
    width: '100%',
  },
  studentItem: {
    alignItems: 'center',
  },
  imageCircle: {
    width: wp('18%'),
    height: wp('18%'),
    borderRadius: wp('9%'),
    borderWidth: 2,
    borderColor: '#E5E7EB',
    padding: 2,
    marginBottom: 8,
    overflow: 'hidden',
  },
  activeImageCircle: {
    borderColor: '#bfcc25',
  },
  studentImage: {
    width: '100%',
    height: '100%',
    borderRadius: wp('9%'),
  },
  studentNameText: {
    fontSize: wp('3%'),
    fontWeight: '600',
    color: '#333',
  },
  progressContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  innerCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentageText: {
    fontSize: hp('4%'),
    fontWeight: 'bold',
    color: '#111827',
  },
  attendanceLabel: {
    fontSize: hp('2%'),
    fontWeight: '700',
    color: '#374151',
    marginTop: -5,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  statusText: {
    fontSize: wp('4%'),
    color: '#bfcc25',
    fontWeight: '600',
    marginLeft: 5,
  },
});