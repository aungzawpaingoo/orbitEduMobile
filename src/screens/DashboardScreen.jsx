// import React, { useEffect, useState, useCallback, useContext } from 'react'
// import { StyleSheet, Text, View, TouchableOpacity, Image, Alert, StatusBar } from 'react-native'
// import * as Location from 'expo-location'
// import { Ionicons } from '@expo/vector-icons';
// import { AnimatedCircularProgress } from 'react-native-circular-progress'
// import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
// import { useFocusEffect, useNavigation } from '@react-navigation/native'
// import API from '../api/axios'
// import { SafeAreaView } from 'react-native-safe-area-context'
// import { AuthContext } from '../context/AuthContext'

// const DashboardScreen = () => {
//   const [profileData, setProfileData] = useState(null)
//   const [locationName, setLocationName] = useState('Fetching location...')
//   const [coords, setCoords] = useState(null)
//   const [progress, setProgress] = useState(0)
//   const [greeting, setGreeting] = useState('')
//   const [attendance, setAttendance] = useState(null)
//   const navigation = useNavigation()

//   // const { user } = useContext(AuthContext);
//   // const role = user?.role;
//   // const isClerk = user?.role === 'clerk';

//   const role = profileData?.role?.toLowerCase()?.trim();
//   const isClerk = role === 'clerk';








//   // 1. Get Location
//   useEffect(() => {
//     (async () => {
//       let { status } = await Location.requestForegroundPermissionsAsync()
//       if (status !== 'granted') {
//         setLocationName('Permission denied')
//         return
//       }
//       let loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High })
//       setCoords(loc.coords)
//       let reverseGeocode = await Location.reverseGeocodeAsync(loc.coords)
//       const address = reverseGeocode[0]
//       const name = `${address?.name || ''}, ${address?.city || ''}`
//       setLocationName(name)
//     })()
//   }, [])

//   // 2. Progress Logic
//   useEffect(() => {
//     const interval = setInterval(() => {
//       const now = new Date()
//       const hour = now.getHours()
//       const minute = now.getMinutes()
//       const clockInHour = 9
//       const clockOutHour = 17
//       const totalMinutes = (clockOutHour - clockInHour) * 60
//       const elapsedMinutes = (hour - clockInHour) * 60 + minute
//       const percentage = Math.max(0, Math.min(100, (elapsedMinutes / totalMinutes) * 100))
//       setProgress(percentage)
//     }, 1000)
//     return () => clearInterval(interval)
//   }, [])




//   // 3. Fetch Data
//   useFocusEffect(
//     useCallback(() => {
//       const fetchData = async () => {
//         try {
//           const res = await API.get('/teachers/me').catch(err => console.error("User fetch error"));


//           if (res)
//             { 
//              // console.log('Profile data received:', res.data);
//               setProfileData(res.data)
//             }



//           // Fetch today's attendance
//           const todayStr = new Date().toISOString().split('T')[0];
//           const historyRes = await API.get(`/attendance?attendance_for=Teacher&start_date=${todayStr}&end_date=${todayStr}`);

//           if (historyRes.data && historyRes.data.length > 0) {
//             setAttendance(historyRes.data[0]);
//           } else {
//             setAttendance(null);
//           }
//         } catch (error) {
//           console.log('Error fetching data', error);
//         }
//       }
//       fetchData();
//     }, [])
//   );

//   useEffect(() => {
//     const now = new Date()
//     const hour = now.getHours()
//     if (hour < 12) setGreeting('Good morning')
//     else if (hour < 18) setGreeting('Good afternoon')
//     else setGreeting('Good evening')
//   }, [])


//   // 4. Handle Check-In/Out
// const handleCheck = async () => {
//   if (!coords) {
//     Alert.alert("Location Required", "Please wait while we fetch your GPS location.");
//     return;
//   }

//   if (
//   !profileData ||
//   !profileData.branch_id ||
//   !profileData.organization_id
// ) {
//   console.log("Profile not ready yet:", profileData);
//   Alert.alert("Loading", "Please wait — profile is still loading.");
//   return;
// }


//   try {
//     const now = new Date();

//     const formatToMySQLTime = (date) => {
//       const h = String(date.getHours()).padStart(2, '0');
//       const m = String(date.getMinutes()).padStart(2, '0');
//       const s = String(date.getSeconds()).padStart(2, '0');
//       return `${h}:${m}:${s}`;
//     };



//     if (!attendance?.check_in_time) {
//       // ✅ First check-in → create attendance row
//       const payload = {
//         attendance_for: 'Teacher',
//         user_id: profileData.user_id,
//         branch_id: profileData.branch_id,
//         organization_id: profileData.organization_id,
//         school_id: profileData.branch_id,
//         status: 'Present',
//         source: 'Mobile App',
//         check_in_time: formatToMySQLTime(now),
//         check_in_location: `${coords.latitude},${coords.longitude}`
//       };

//       await API.post('/attendance', payload);

//     } else if (attendance?.check_in_time && !attendance?.check_out_time) {

//       // ✅ Check-out → update existing attendance row
//       if (!attendance.id) {
//         Alert.alert("Error", "Attendance ID missing. Cannot check-out.");
//         return;
//       }

//       // ✅ Check-out → update existing attendance row
//       const payload = {
//         check_out_time: formatToMySQLTime(now),
//         check_out_location: `${coords.latitude},${coords.longitude}`
//       };

//       // Use the attendance ID to update
//       await API.put(`/attendance/${attendance.id}`, payload);
//     }

//     // Fetch updated attendance
//     const todayStr = new Date().toISOString().split('T')[0];
//     const historyRes = await API.get(`/attendance?attendance_for=Teacher&start_date=${todayStr}&end_date=${todayStr}`);

//     if (historyRes.data && historyRes.data.length > 0) {
//       setAttendance(historyRes.data[0]);
//     }

//   } catch (error) {
//     console.log('Attendance error:', error.response?.data || error);
//     const msg = error.response?.data?.message || 'Failed to record attendance.';
//     Alert.alert('Error', msg);
//   }
// };




//   // 5. IMPROVED Time Formatter (Handles "2025-12-13 21:50:00" AND "21:50:00")
//   const formatTime = (timeString) => {
//     if (!timeString) return '--:--'

//     try {
//       let date;
//       // Check if it's a full ISO string or SQL Datetime (contains "-")
//       if (timeString.includes('-')) {
//         date = new Date(timeString);
//       } else {
//         // It's just a time string "HH:MM:SS"
//         const [hours, minutes] = timeString.split(':');
//         date = new Date();
//         date.setHours(parseInt(hours));
//         date.setMinutes(parseInt(minutes));
//       }

//       let h = date.getHours()
//       const m = String(date.getMinutes()).padStart(2, '0')
//       const ampm = h >= 12 ? 'PM' : 'AM'
//       h = h % 12 || 12
//       return `${h}:${m} ${ampm}`
//     } catch (e) {
//       console.log("Time format error", e)
//       return timeString; // Fallback to showing raw string
//     }
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* <TouchableOpacity style={styles.profileContainer} onPress={() => navigation.navigate('Profile')}> */}
//       <StatusBar backgroundColor="#bfcc25" barStyle="light-content"></StatusBar>

//       <TouchableOpacity style={styles.profileContainer}>
//         <Image
//           source={{
//             uri: profileData?.profileImage
//               ? `http://192.168.100.72:5000/uploads/${profileData.profileImage.replace(/\\/g, '/')}`
//               : undefined
//           }}
//           style={styles.avatar}
//         />
//         <View>
//           <Text style={styles.name}>{profileData?.name || 'Loading...'}</Text>
//           <Text style={styles.role}>{profileData?.role || 'Role...'}</Text>
//         </View>
//       </TouchableOpacity>

//       <Text style={styles.greetingText}>{greeting}, {profileData?.name}!</Text>
//       <Text style={styles.shiftLable}>Your shift will be from 09:00 AM to 05:00 PM</Text>

//       <View style={styles.progressContainer}>
//         <AnimatedCircularProgress
//           size={wp('60%')}
//           width={wp('2.5%')}
//           fill={progress}
//           tintColor="#bfcc25"
//           backgroundColor="#E5E7EB"
//           duration={500}
//         >
//           {() => (
//             <TouchableOpacity style={styles.innerCircle} onPress={handleCheck} 
// >
//               <Ionicons name="finger-print-outline" size={wp('10%')} color="black" />
//               <Text style={styles.clockText}>
//                 {!attendance?.check_in_time
//                   ? 'Check-in'
//                   : !attendance?.check_out_time
//                     ? 'Check-out'
//                     : 'Done'}
//               </Text>
//             </TouchableOpacity>
//           )}
//         </AnimatedCircularProgress>
//       </View>

//       <Text style={styles.locationText}>
//         <Ionicons name="location" size={wp('4%')} color="red" /> {locationName}
//       </Text>

//       <View style={styles.bottomContainer}>
//         <View style={styles.activityCard}>
//           <Text style={styles.cardTime}>{formatTime(attendance?.check_in_time)}</Text>

//           <Text style={styles.cardLabel}>Check-in</Text>
//         </View>

//         <View style={styles.activityCard}>
//           <Text style={styles.cardTime}>{formatTime(attendance?.check_out_time)}</Text>
//           <Text style={styles.cardLabel}>Check-out</Text>
//         </View>

//         <View style={styles.activityCard}>
//           <Text style={styles.cardTime}>{attendance?.late_minutes > 0 ? `${attendance.late_minutes} min` : '--'}</Text>
//           <Text style={styles.cardLabel}>Late By</Text>
//         </View>
//       </View>
//       {/* ... Navigation Cards (unchanged) ... */}
//       <View style={styles.navigationCards}>
//         <TouchableOpacity style={styles.navCard} onPress={() => navigation.navigate('AttendanceLogs')}>
//           <Ionicons name="reader-outline" size={wp('6.5%')} color="#bfcc25" />
//           <Text style={styles.navCardText}>Check-in History</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.navCard} onPress={() => navigation.navigate('StudentList')}>
//           <Ionicons name="people-outline" size={wp('6.5%')} color="#bfcc25" />
//           <Text style={styles.navCardText}>Students List View</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.navCard} onPress={() => navigation.navigate(isClerk ? 'FeesCollection' : 'MyClass')}>
//           <Ionicons name={isClerk ? 'cash-outline' : 'book-outline'} size={wp('6.5%')} color="#bfcc25" />
//           <Text style={styles.navCardText}>{isClerk ? "Fees Collection" : "My Class Schedules"}</Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   )
// }

// export default DashboardScreen

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'white',
//     alignItems: 'center',
//     paddingHorizontal: wp('4%'),
//     paddingTop: hp('1%'),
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
//     marginTop: hp('1%'),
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
//     fontSize: wp('4.4%'),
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
//     marginTop: hp('1.5%'),
//   },
//   navCard: {
//     backgroundColor: '#f8f9f9ff',
//     paddingVertical: hp('2%'),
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
// })






// import React, { useEffect, useState, useCallback, useContext } from 'react'
// import { StyleSheet, Text, View, TouchableOpacity, Image, Alert, StatusBar } from 'react-native'
// import * as Location from 'expo-location'
// import { Ionicons } from '@expo/vector-icons';
// import { AnimatedCircularProgress } from 'react-native-circular-progress'
// import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
// import { useFocusEffect, useNavigation } from '@react-navigation/native'
// import API from '../api/axios'
// import { SafeAreaView } from 'react-native-safe-area-context'
// import { AuthContext } from '../context/AuthContext'

// const DashboardScreen = () => {
//   const [profileData, setProfileData] = useState(null)
//   const [locationName, setLocationName] = useState('Fetching location...')
//   const [coords, setCoords] = useState(null)
//   const [progress, setProgress] = useState(0)
//   const [greeting, setGreeting] = useState('')
//   const [attendance, setAttendance] = useState(null)
//   const navigation = useNavigation()

//   // const { user } = useContext(AuthContext);
//   // const role = user?.role;
//   // const isClerk = user?.role === 'clerk';

//   const role = profileData?.role?.toLowerCase()?.trim();
//   const isClerk = role === 'clerk';








//   // 1. Get Location
//   useEffect(() => {
//     (async () => {
//       let { status } = await Location.requestForegroundPermissionsAsync()
//       if (status !== 'granted') {
//         setLocationName('Permission denied')
//         return
//       }
//       let loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High })
//       setCoords(loc.coords)
//       let reverseGeocode = await Location.reverseGeocodeAsync(loc.coords)
//       const address = reverseGeocode[0]
//       const name = `${address?.name || ''}, ${address?.city || ''}`
//       setLocationName(name)
//     })()
//   }, [])

//   // 2. Progress Logic
//   useEffect(() => {
//     const interval = setInterval(() => {
//       const now = new Date()
//       const hour = now.getHours()
//       const minute = now.getMinutes()
//       const clockInHour = 9
//       const clockOutHour = 17
//       const totalMinutes = (clockOutHour - clockInHour) * 60
//       const elapsedMinutes = (hour - clockInHour) * 60 + minute
//       const percentage = Math.max(0, Math.min(100, (elapsedMinutes / totalMinutes) * 100))
//       setProgress(percentage)
//     }, 1000)
//     return () => clearInterval(interval)
//   }, [])




//   // 3. Fetch Data
//   useFocusEffect(
//     useCallback(() => {
//       const fetchData = async () => {
//         try {
//           const res = await API.get('/teachers/me').catch(err => console.error("User fetch error"));


//           if (res)
//             { 
//              // console.log('Profile data received:', res.data);
//               setProfileData(res.data)
//             }



//           // Fetch today's attendance
//           const todayStr = new Date().toISOString().split('T')[0];
//           const historyRes = await API.get(`/attendance?attendance_for=Teacher&start_date=${todayStr}&end_date=${todayStr}`);

//           if (historyRes.data && historyRes.data.length > 0) {
//             setAttendance(historyRes.data[0]);
//           } else {
//             setAttendance(null);
//           }
//         } catch (error) {
//           console.log('Error fetching data', error);
//         }
//       }
//       fetchData();
//     }, [])
//   );

//   useEffect(() => {
//     const now = new Date()
//     const hour = now.getHours()
//     if (hour < 12) setGreeting('Good morning')
//     else if (hour < 18) setGreeting('Good afternoon')
//     else setGreeting('Good evening')
//   }, [])


//   // 4. Handle Check-In/Out
// const handleCheck = async () => {
//   if (!coords) {
//     Alert.alert("Location Required", "Please wait while we fetch your GPS location.");
//     return;
//   }

//   if (
//   !profileData ||
//   !profileData.branch_id ||
//   !profileData.organization_id
// ) {
//   console.log("Profile not ready yet:", profileData);
//   Alert.alert("Loading", "Please wait — profile is still loading.");
//   return;
// }


//   try {
//     const now = new Date();

//     const formatToMySQLTime = (date) => {
//       const h = String(date.getHours()).padStart(2, '0');
//       const m = String(date.getMinutes()).padStart(2, '0');
//       const s = String(date.getSeconds()).padStart(2, '0');
//       return `${h}:${m}:${s}`;
//     };



//     if (!attendance?.check_in_time) {
//       // ✅ First check-in → create attendance row
//       const payload = {
//         attendance_for: 'Teacher',
//         user_id: profileData.user_id,
//         branch_id: profileData.branch_id,
//         organization_id: profileData.organization_id,
//         school_id: profileData.branch_id,
//         status: 'Present',
//         source: 'Mobile App',
//         check_in_time: formatToMySQLTime(now),
//         check_in_location: `${coords.latitude},${coords.longitude}`
//       };

//       await API.post('/attendance', payload);

//     } else if (attendance?.check_in_time && !attendance?.check_out_time) {

//       // ✅ Check-out → update existing attendance row
//       if (!attendance.id) {
//         Alert.alert("Error", "Attendance ID missing. Cannot check-out.");
//         return;
//       }

//       // ✅ Check-out → update existing attendance row
//       const payload = {
//         check_out_time: formatToMySQLTime(now),
//         check_out_location: `${coords.latitude},${coords.longitude}`
//       };

//       // Use the attendance ID to update
//       await API.put(`/attendance/${attendance.id}`, payload);
//     }

//     // Fetch updated attendance
//     const todayStr = new Date().toISOString().split('T')[0];
//     const historyRes = await API.get(`/attendance?attendance_for=Teacher&start_date=${todayStr}&end_date=${todayStr}`);

//     if (historyRes.data && historyRes.data.length > 0) {
//       setAttendance(historyRes.data[0]);
//     }

//   } catch (error) {
//     console.log('Attendance error:', error.response?.data || error);
//     const msg = error.response?.data?.message || 'Failed to record attendance.';
//     Alert.alert('Error', msg);
//   }
// };




//   // 5. IMPROVED Time Formatter (Handles "2025-12-13 21:50:00" AND "21:50:00")
//   const formatTime = (timeString) => {
//     if (!timeString) return '--:--'

//     try {
//       let date;
//       // Check if it's a full ISO string or SQL Datetime (contains "-")
//       if (timeString.includes('-')) {
//         date = new Date(timeString);
//       } else {
//         // It's just a time string "HH:MM:SS"
//         const [hours, minutes] = timeString.split(':');
//         date = new Date();
//         date.setHours(parseInt(hours));
//         date.setMinutes(parseInt(minutes));
//       }

//       let h = date.getHours()
//       const m = String(date.getMinutes()).padStart(2, '0')
//       const ampm = h >= 12 ? 'PM' : 'AM'
//       h = h % 12 || 12
//       return `${h}:${m} ${ampm}`
//     } catch (e) {
//       console.log("Time format error", e)
//       return timeString; // Fallback to showing raw string
//     }
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* <TouchableOpacity style={styles.profileContainer} onPress={() => navigation.navigate('Profile')}> */}
//       <StatusBar backgroundColor="#bfcc25" barStyle="light-content"></StatusBar>

//       <TouchableOpacity style={styles.profileContainer}>
//         <Image
//           source={{
//             uri: profileData?.profileImage
//               ? `http://192.168.100.72:5000/uploads/${profileData.profileImage.replace(/\\/g, '/')}`
//               : undefined
//           }}
//           style={styles.avatar}
//         />
//         <View>
//           <Text style={styles.name}>{profileData?.name || 'Loading...'}</Text>
//           <Text style={styles.role}>{profileData?.role || 'Role...'}</Text>
//         </View>
//       </TouchableOpacity>

//       <Text style={styles.greetingText}>{greeting}, {profileData?.name}!</Text>
//       <Text style={styles.shiftLable}>Your shift will be from 09:00 AM to 05:00 PM</Text>

//       <View style={styles.progressContainer}>
//         <AnimatedCircularProgress
//           size={wp('60%')}
//           width={wp('2.5%')}
//           fill={progress}
//           tintColor="#bfcc25"
//           backgroundColor="#E5E7EB"
//           duration={500}
//         >
//           {() => (
//             <TouchableOpacity style={styles.innerCircle} onPress={handleCheck} 
// >
//               <Ionicons name="finger-print-outline" size={wp('10%')} color="black" />
//               <Text style={styles.clockText}>
//                 {!attendance?.check_in_time
//                   ? 'Check-in'
//                   : !attendance?.check_out_time
//                     ? 'Check-out'
//                     : 'Done'}
//               </Text>
//             </TouchableOpacity>
//           )}
//         </AnimatedCircularProgress>
//       </View>

//       <Text style={styles.locationText}>
//         <Ionicons name="location" size={wp('4%')} color="red" /> {locationName}
//       </Text>

//       <View style={styles.bottomContainer}>
//         <View style={styles.activityCard}>
//           <Text style={styles.cardTime}>{formatTime(attendance?.check_in_time)}</Text>

//           <Text style={styles.cardLabel}>Check-in</Text>
//         </View>

//         <View style={styles.activityCard}>
//           <Text style={styles.cardTime}>{formatTime(attendance?.check_out_time)}</Text>
//           <Text style={styles.cardLabel}>Check-out</Text>
//         </View>

//         <View style={styles.activityCard}>
//           <Text style={styles.cardTime}>{attendance?.late_minutes > 0 ? `${attendance.late_minutes} min` : '--'}</Text>
//           <Text style={styles.cardLabel}>Late By</Text>
//         </View>
//       </View>
//       {/* ... Navigation Cards (unchanged) ... */}
//       <View style={styles.navigationCards}>
//         <TouchableOpacity style={styles.navCard} onPress={() => navigation.navigate('AttendanceLogs')}>
//           <Ionicons name="reader-outline" size={wp('6.5%')} color="#bfcc25" />
//           <Text style={styles.navCardText}>Check-in History</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.navCard} onPress={() => navigation.navigate('StudentList')}>
//           <Ionicons name="people-outline" size={wp('6.5%')} color="#bfcc25" />
//           <Text style={styles.navCardText}>Students List View</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.navCard} onPress={() => navigation.navigate(isClerk ? 'FeesCollection' : 'MyClass')}>
//           <Ionicons name={isClerk ? 'cash-outline' : 'book-outline'} size={wp('6.5%')} color="#bfcc25" />
//           <Text style={styles.navCardText}>{isClerk ? "Fees Collection" : "My Class Schedules"}</Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   )
// }

// export default DashboardScreen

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
//     marginTop: hp('1%'),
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
//     fontSize: wp('4.4%'),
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
//     marginTop: hp('1.5%'),
//   },
//   navCard: {
//     backgroundColor: '#f8f9f9ff',
//     paddingVertical: hp('2%'),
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
// })















import React, { useEffect, useState, useCallback, useContext } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, Alert, StatusBar } from 'react-native';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import API from '../api/axios';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../context/AuthContext';

const DashboardScreen = () => {
  const [profileData, setProfileData] = useState(null);
  const [locationName, setLocationName] = useState('Fetching location...');
  const [coords, setCoords] = useState(null);
  const [progress, setProgress] = useState(0);
  const [greeting, setGreeting] = useState('');
  const [attendance, setAttendance] = useState(null);

  const navigation = useNavigation();
  const { user } = useContext(AuthContext);

  // 0️⃣ Guard for user loading
  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ textAlign: 'center', marginTop: 50 }}>Loading user...</Text>
      </SafeAreaView>
    );
  }

  // const role = user.role?.toLowerCase() || '';
  // const isClerk = role === 'clerk';

  const isClerk = profileData?.role === 'Clerk';
  //console.log('Is Clerk:', isClerk);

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

  // 3️⃣ Fetch profile & attendance
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        try {
          const profileEndpoint = isClerk ? '/profile/me' : '/teachers/me';
          const res = await API.get(profileEndpoint);
          setProfileData(res.data);
          //console.log('Profile', res.data);
          console.log('Profile Role:', res.data.role);

          const todayStr = new Date().toISOString().split('T')[0];
          const attendanceFor = isClerk ? 'Clerk' : 'Teacher';
          const historyRes = await API.get(
            `/attendance?attendance_for=${attendanceFor}&start_date=${todayStr}&end_date=${todayStr}`
          );
          setAttendance(historyRes.data?.[0] || null);
        } catch (error) {
          console.log('Error fetching data:', error);
        }
      };
      fetchData();
    }, [isClerk])
  );

  // 4️⃣ Greeting
  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  // 5️⃣ Check-in / Check-out
  const handleCheck = async () => {
    if (!coords) {
      Alert.alert('Location Required', 'Please wait while we fetch your GPS location.');
      return;
    }
    // if (!profileData?.branch_id || !profileData?.organization_id) {
    //   Alert.alert('Loading', 'Please wait — profile is still loading.');
    //   return;
    // }

    try {
      const now = new Date();
      const formatToMySQLTime = (date) => {
        const h = String(date.getHours()).padStart(2, '0');
        const m = String(date.getMinutes()).padStart(2, '0');
        const s = String(date.getSeconds()).padStart(2, '0');
        return `${h}:${m}:${s}`;
      };

      const attendanceFor = isClerk ? 'Clerk' : 'Teacher';

      if (!attendance?.check_in_time) {
        const payload = {
          attendance_for: attendanceFor,
          user_id: profileData.user_id,
          branch_id: profileData.branch_id || user.branch_id,
          organization_id: profileData.organization_id || user.organization_id,
          school_id: profileData.branch_id || user.branch_id,
          status: 'Present',
          source: 'Mobile App',
          check_in_time: formatToMySQLTime(now),
          check_in_location: `${coords.latitude},${coords.longitude}`,
        };
        await API.post('/attendance', payload);
      } else if (attendance?.check_in_time && !attendance?.check_out_time) {
        if (!attendance.id) {
          Alert.alert('Error', 'Attendance ID missing. Cannot check-out.');
          return;
        }
        const payload = {
          check_out_time: formatToMySQLTime(now),
          check_out_location: `${coords.latitude},${coords.longitude}`,
        };
        await API.put(`/attendance/${attendance.id}`, payload);
      }

      const todayStr = new Date().toISOString().split('T')[0];
      const historyRes = await API.get(
        `/attendance?attendance_for=${attendanceFor}&start_date=${todayStr}&end_date=${todayStr}`
      );
      setAttendance(historyRes.data?.[0] || null);
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to record attendance.';
      Alert.alert('Error', msg);
      console.log('Attendance error:', error);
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
            uri: profileData.profileImage
              ? `http://192.168.100.72:5000/uploads/${profileData.profileImage.replace(/\\/g, '/')}`
              : 'https://static.vecteezy.com/system/resources/thumbnails/069/689/221/small/a-man-with-glasses-sitting-at-a-desk-in-an-office-free-photo.jpeg',
          }}
          style={styles.avatar}
        />
        <View>
          <Text style={styles.name}>{profileData.name}</Text>
          <Text style={styles.role}>{profileData.role}</Text>
        </View>
      </TouchableOpacity>

      <Text style={styles.greetingText}>
        {greeting}, {profileData.name || user.username}!
      </Text>
      <Text style={styles.shiftLable}>Your shift will be from 09:00 AM to 05:00 PM</Text>

      <View style={styles.progressContainer}>
        <AnimatedCircularProgress
          size={wp('60%')}
          width={wp('2.5%')}
          fill={progress}
          tintColor="#bfcc25"
          backgroundColor="#E5E7EB"
          duration={500}
        >
          {() => (
            <TouchableOpacity style={styles.innerCircle} onPress={handleCheck}>
              <Ionicons name="finger-print-outline" size={wp('10%')} color="black" />
              <Text style={styles.clockText}>
                {!attendance?.check_in_time
                  ? 'Check-in'
                  : !attendance?.check_out_time
                    ? 'Check-out'
                    : 'Done'}
              </Text>
            </TouchableOpacity>
          )}
        </AnimatedCircularProgress>
      </View>

      <Text style={styles.locationText}>
        <Ionicons name="location" size={wp('4%')} color="red" /> {locationName}
      </Text>

      <View style={styles.bottomContainer}>
        <View style={styles.activityCard}>
          <Text style={styles.cardTime}>{formatTime(attendance?.check_in_time)}</Text>
          <Text style={styles.cardLabel}>Check-in</Text>
        </View>
        <View style={styles.activityCard}>
          <Text style={styles.cardTime}>{formatTime(attendance?.check_out_time)}</Text>
          <Text style={styles.cardLabel}>Check-out</Text>
        </View>
        <View style={styles.activityCard}>
          <Text style={styles.cardTime}>
            {attendance?.late_minutes > 0 ? `${attendance.late_minutes} min` : '--'}
          </Text>
          <Text style={styles.cardLabel}>Late By</Text>
        </View>
      </View>

      {/* Navigation cards */}
      <View style={styles.navigationCards}>
        <TouchableOpacity
          style={styles.navCard}
          onPress={() => navigation.navigate('AttendanceLogs')}
        >
          <Ionicons name="reader-outline" size={wp('6.5%')} color="#bfcc25" />
          <Text style={styles.navCardText}>Check-in History</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navCard}
          onPress={() => navigation.navigate('StudentList')}
        >
          <Ionicons name="people-outline" size={wp('6.5%')} color="#bfcc25" />
          <Text style={styles.navCardText}>Students List View</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navCard}
          onPress={() =>
            navigation.navigate(isClerk ? 'FeesCollection' : 'MyClass')
          }
        >
          <Ionicons
            name={isClerk ? 'cash-outline' : 'book-outline'}
            size={wp('6.5%')}
            color="#bfcc25"
          />

          <Text style={styles.navCardText}>
            {isClerk ? 'Fees Collection' : 'My Class Schedules'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default DashboardScreen;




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
    marginTop: hp('1%'),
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
    fontSize: wp('4.4%'),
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
    marginTop: hp('1.5%'),
  },
  navCard: {
    backgroundColor: '#f8f9f9ff',
    paddingVertical: hp('2%'),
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
})
