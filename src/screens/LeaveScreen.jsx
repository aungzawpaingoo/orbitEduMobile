// import React, { useRef, useState, useLayoutEffect } from 'react'
// import {
//   StyleSheet,
//   Text,
//   View,
//   TouchableOpacity,
//   FlatList,
//   Dimensions,
//   ScrollView,
// } from 'react-native'
// import PagerView from 'react-native-pager-view'
// import { AnimatedCircularProgress } from 'react-native-circular-progress'
// import { Ionicons } from '@expo/vector-icons';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen'
// import { Button } from 'react-native-paper'

// const { width } = Dimensions.get('window')

// const leavePages = [
//   { type: 'Annual Leave', used: 4, total: 12 },
//   { type: 'Casual Leave', used: 2, total: 6 },
//   { type: 'Compassionate Leave', used: 1, total: 3 },
//   { type: 'Examination Leave', used: 0, total: 4 },
//   { type: 'Married Leave', used: 1, total: 2 },
//   { type: 'Medical Leave', used: 3, total: 6 },
//   { type: 'Paternity Leave', used: 1, total: 2 },
//   { type: 'Sick Leave', used: 2, total: 5 },
//   { type: 'Unpaid Leave', used: 0, total: 10 },
// ]

// const teacherLeaves = [
//   { name: 'Tr. Aye Aye', leaveType: 'Medical', date: 'July 22, 2025' },
//   { name: 'Tr. Kyaw Kyaw', leaveType: 'Annual', date: 'July 23, 2025' },
//   { name: 'Tr. Thida', leaveType: 'Sick', date: 'July 22, 2025' },
// ]

// const holidays = [
//   { title: "New Year's Day", date: 'Wed, Jan 1' },
//   { title: 'Union Day', date: 'Fri, Feb 12' },
//   { title: "Peasants' Day", date: 'Sun, Mar 2' },
//   { title: 'Armed Forces Day', date: 'Sat, Mar 27' },
//   { title: 'Thingyan Festival', date: 'Mon, Apr 13' },
//   { title: 'Labour Day', date: 'Wed, May 1' },
//   { title: "Buddha's Birthday", date: 'Thu, May 23' },
//   { title: "Martyrs’ Day", date: 'Thu, Jul 19' },
//   { title: 'Independence Day', date: 'Fri, Jan 4' },
//   { title: 'National Day', date: 'Sun, Dec 26' },
//   { title: 'Christmas Day', date: 'Mon, Dec 25' },
// ]

// const LeaveScreen = ({ navigation }) => {
//   const pagerRef = useRef(null)
//   const [page, setPage] = useState(0)
//   const [showTeacherLeaves, setShowTeacherLeaves] = useState(false)


//   useLayoutEffect(() => {
//     navigation.setOptions({
//       headerRight: () => (
//         <TouchableOpacity onPress={() => (console.log('press'))} style={{ marginRight: 16 }}>
//           {/* <Ionicons name="add-circle-outline" size={33} color="white" /> */}
//         </TouchableOpacity>
//       ),
//     })
//   }, [navigation])

//   const goToPage = (index) => {
//     pagerRef.current.setPage(index)
//     setPage(index)
//   }

//   const getInitials = (name) => {
//     return name
//       .replace('Tr.', '')
//       .split(' ')
//       .map((n) => n[0])
//       .join('')
//       .toUpperCase()
//   }

//   return (
//     <ScrollView style={styles.container}>
//       <View style={styles.carouselWrapper}>
//         <TouchableOpacity
//           disabled={page === 0}
//           onPress={() => goToPage(page - 1)}
//           style={styles.arrowButton}
//         >
//           <Ionicons  name="chevron-back" size={24} color={page === 0 ? '#D1D5DB' : '#374151'} />
//         </TouchableOpacity>

//         <PagerView
//           style={styles.pagerView}
//           initialPage={0}
//           ref={pagerRef}
//           onPageSelected={(e) => setPage(e.nativeEvent.position)}
//         >
//           {leavePages.map((item, index) => {
//             const fill = (item.used / item.total) * 100
//             return (
//               <View key={index} style={styles.page}>
//                 <View style={styles.leaveCard}>
//                   <AnimatedCircularProgress
//                     size={100}
//                     width={8}
//                     fill={fill}
//                     tintColor="#bfcc25"
//                     backgroundColor="#E5E7EB"
//                   >
//                     {() => (
//                       <Text style={styles.leaveUsed}>
//                         {item.used}/{item.total}
//                       </Text>
//                     )}
//                   </AnimatedCircularProgress>
//                   <Text style={styles.leaveType}>{item.type}</Text>
//                 </View>
//               </View>
//             )
//           })}
//         </PagerView>

//         <TouchableOpacity
//           disabled={page === leavePages.length - 1}
//           onPress={() => goToPage(page + 1)}
//           style={styles.arrowButton}
//         >
//           <Ionicons 
//             name="chevron-forward"
//             size={24}
//             color={page === leavePages.length - 1 ? '#D1D5DB' : '#374151'}
//           />
//         </TouchableOpacity>
//       </View>

//       <View style={styles.dotsContainer}>
//         {leavePages.map((_, index) => (
//           <View
//             key={index}
//             style={[styles.dot, page === index && styles.activeDot]}
//           />
//         ))}
//       </View>

//       <View style={styles.buttonRow}>
//         <Button
//           mode="contained"
//           onPress={() => navigation.navigate('LeaveForm')}
//           style={styles.paperButton}
//           labelStyle={styles.paperButtonText}
//           buttonColor='#bfcc25'
//         >
//           Apply Leave
//         </Button>

//         <Button
//           mode="outlined"
//           onPress={() => navigation.navigate('LeaveHistory')}
//           style={styles.paperButton}
//           labelStyle={styles.paperButtonTextOutline}
//         >
//           Leave History
//         </Button>
//       </View>



//       <View style={styles.sectionCard}>
//         <TouchableOpacity
//           onPress={() => setShowTeacherLeaves(!showTeacherLeaves)}
//           style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
//         >
//           <Text style={styles.sectionTitle}>Teachers on Leave</Text>
//           <Ionicons 
//             name={showTeacherLeaves ? 'chevron-up' : 'chevron-down'}
//             size={22}
//             color="#374151"
//           />
//         </TouchableOpacity>

//         {showTeacherLeaves && (
//           <FlatList
//             data={teacherLeaves}
//             keyExtractor={(_, index) => index.toString()}
//             scrollEnabled={false}
//             ItemSeparatorComponent={() => <View style={styles.separator} />}
//             renderItem={({ item }) => (
//               <View style={styles.detailItem}>
//                 <View style={styles.avatar}>
//                   <Text style={styles.avatarText}>{getInitials(item.name)}</Text>
//                 </View>
//                 <View>
//                   <Text style={styles.detailName}>{item.name}</Text>
//                   <Text style={styles.detailText}>
//                     {item.leaveType} • {item.date}
//                   </Text>
//                 </View>
//               </View>
//             )}
//           />
//         )}
//       </View>

//       <View style={styles.sectionCard}>
//         <Text style={styles.sectionTitle}>Upcoming Holidays</Text>
//         {holidays.map((item, index) => (
//           <View key={index}>
//             <View style={styles.detailItem}>
//               <View style={styles.avatarTwo}>
//                 <Text style={styles.avatarTwoText}>{item.date.split(', ')[0]}</Text>
//               </View>
//               <View>
//                 <Text style={styles.holidayTitle}>{item.title}</Text>
//                 <Text style={styles.holidayDate}>{item.date}</Text>
//               </View>
//             </View>
//             {index !== holidays.length - 1 && <View style={styles.separator} />}
//           </View>
//         ))}
//       </View>
//     </ScrollView>
//   )
// }

// export default LeaveScreen


// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//     padding: 0,
//   },
//   carouselWrapper: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   arrowButton: {
//     paddingHorizontal: wp('2%'),
//   },
//   pagerView: {
//     flex: 1,
//     height: hp('22%'),
//   },
//   page: {
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   leaveCard: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: wp('3%'),
//     padding: wp('5%'),
//     alignItems: 'center',
//     width: wp('65%'),
//   },
//   leaveUsed: {
//     fontSize: wp('4%'),
//     fontWeight: '600',
//     color: '#111827',
//   },
//   leaveType: {
//     fontSize: wp('4%'),
//     marginTop: hp('1.5%'),
//     color: '#374151',
//     fontWeight: '500',
//   },
//   dotsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginVertical: hp('1%'),
//   },
//   dot: {
//     width: wp('1%'),
//     height: wp('1%'),
//     borderRadius: wp('1%'),
//     backgroundColor: '#D1D5DB',
//     marginHorizontal: wp('1%'),
//   },
//   activeDot: {
//     backgroundColor: '#bfcc25',
//   },

//   buttonRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-evenly',
//     alignItems: 'center',
//     marginTop: hp('1.5%'),
//     marginBottom: hp('1%'),
//   },

//   paperButton: {
//     width: wp('40%'),
//     borderRadius: wp('1.2%'),
//     borderColor:'#bfcc25',
//   },

//   paperButtonText: {
//     fontSize: hp('1.6%'),
//     fontWeight: '400',
//     color: '#fff',
//   },

//   paperButtonTextOutline: {
//     fontSize: hp('1.6%'),
//     fontWeight: '400',
//     color: '#bfcc25',
//   },

//   actionButton: {
//     backgroundColor: '#bfcc25',
//     paddingVertical: hp('1%'),
//     paddingHorizontal: wp('8%'),
//     borderRadius: wp('1.2%'),
//   },

//   actionButtonOutline: {
//     borderWidth: 1.5,
//     borderColor: '#bfcc25',
//     paddingVertical: hp('1.3%'),
//     paddingHorizontal: wp('8%'),
//     borderRadius: wp('1.2%'),
//   },

//   buttonText: {
//     color: '#FFFFFF',
//     fontSize: wp('3.5%'),
//     fontWeight: '400',
//   },

//   buttonTextOutline: {
//     color: '#bfcc25',
//     fontSize: wp('3.5%'),
//     fontWeight: '400',
//   },

//   sectionCard: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: wp('3%'),
//     padding: wp('4%'),
//     marginTop: hp('2%'),
//   },
//   sectionTitle: {
//     fontSize: wp('4%'),
//     fontWeight: '500',
//     marginBottom: hp('2%'),
//     color: '#000000ff',
//   },
//   detailItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: wp('3%'),
//     paddingVertical: hp('1%'),
//   },
//   detailName: {
//     fontSize: wp('4%'),
//     fontWeight: '600',
//     color: 'black',
//   },
//   detailText: {
//     fontSize: wp('3.5%'),
//     color: '#75819bff',
//     marginTop: hp('0.5%'),
//   },
//   holidayTitle: {
//     fontSize: wp('4%'),
//     fontWeight: '500',
//     color: '#1F2937',
//   },
//   holidayDate: {
//     fontSize: wp('3.5%'),
//     color: '#6B7280',
//     marginTop: hp('0.5%'),
//   },
//   separator: {
//     height: 1,
//     backgroundColor: '#E5E7EB',
//     marginVertical: hp('0.5%'),
//   },
//   avatar: {
//     width: wp('11%'),
//     height: wp('11%'),
//     borderRadius: wp('1.5%'),
//     backgroundColor: '#bfcc25',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   avatarTwo: {
//     width: wp('11%'),
//     height: wp('11%'),
//     borderRadius: wp('1.5%'),
//     backgroundColor: '#bfcc25',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   avatarText: {
//     fontSize: hp('2%'),
//     fontWeight: '700',
//     color: 'white',
//   },
//   avatarTwoText: {
//     fontSize: hp('2%'),
//     fontWeight: '700',
//     color: 'white',
//   },
// })




// import React, { useRef, useState, useLayoutEffect, useEffect } from 'react'
// import {
//   StyleSheet,
//   Text,
//   View,
//   TouchableOpacity,
//   FlatList,
//   Dimensions,
//   ScrollView,
// } from 'react-native'
// import PagerView from 'react-native-pager-view'
// import { AnimatedCircularProgress } from 'react-native-circular-progress'
// import { Ionicons } from '@expo/vector-icons';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen'
// import { Button } from 'react-native-paper'
// import { LineChart } from 'react-native-chart-kit';
// import API from '../api/axios';

// const { width } = Dimensions.get('window')

// const leavePages = [
//   { type: 'Annual Leave', used: 4, total: 12 },
//   { type: 'Casual Leave', used: 2, total: 6 },
//   { type: 'Compassionate Leave', used: 1, total: 3 },
//   { type: 'Examination Leave', used: 0, total: 4 },
//   { type: 'Married Leave', used: 1, total: 2 },
//   { type: 'Medical Leave', used: 3, total: 6 },
//   { type: 'Paternity Leave', used: 1, total: 2 },
//   { type: 'Sick Leave', used: 2, total: 5 },
//   { type: 'Unpaid Leave', used: 0, total: 10 },
// ]

// const teacherLeaves = [
//   { name: 'Tr. Aye Aye', leaveType: 'Medical', date: 'July 22, 2025' },
//   { name: 'Tr. Kyaw Kyaw', leaveType: 'Annual', date: 'July 23, 2025' },
//   { name: 'Tr. Thida', leaveType: 'Sick', date: 'July 22, 2025' },
// ]

// const holidays = [
//   { title: "New Year's Day", date: 'Wed, Jan 1' },
//   { title: 'Union Day', date: 'Fri, Feb 12' },
//   { title: "Peasants' Day", date: 'Sun, Mar 2' },
//   { title: 'Armed Forces Day', date: 'Sat, Mar 27' },
//   { title: 'Thingyan Festival', date: 'Mon, Apr 13' },
//   { title: 'Labour Day', date: 'Wed, May 1' },
//   { title: "Buddha's Birthday", date: 'Thu, May 23' },
//   { title: "Martyrs’ Day", date: 'Thu, Jul 19' },
//   { title: 'Independence Day', date: 'Fri, Jan 4' },
//   { title: 'National Day', date: 'Sun, Dec 26' },
//   { title: 'Christmas Day', date: 'Mon, Dec 25' },
// ]

// const LeaveScreen = ({ navigation }) => {
//   const pagerRef = useRef(null)
//   const [page, setPage] = useState(0)
//   const [showTeacherLeaves, setShowTeacherLeaves] = useState(false)
//   const [leaves, setLeaves] = useState([]);
//   const [loading, setLoading] = useState(false);



//   useLayoutEffect(() => {
//     navigation.setOptions({
//       headerRight: () => (
//         <TouchableOpacity onPress={() => (console.log('press'))} style={{ marginRight: 16 }}>
//           {/* <Ionicons name="add-circle-outline" size={33} color="white" /> */}
//         </TouchableOpacity>
//       ),
//     })
//   }, [navigation])

//   const goToPage = (index) => {
//     pagerRef.current.setPage(index)
//     setPage(index)
//   }

//   const getInitials = (name) => {
//     return name
//       .replace('Tr.', '')
//       .split(' ')
//       .map((n) => n[0])
//       .join('')
//       .toUpperCase()
//   }

//   useEffect(() => {
//     fetchLeaves();
//   }, []);

//   const fetchLeaves = async () => {
//     try {
//       setLoading(true);
//       const res = await API.get('/leave-requests');
//       setLeaves(res.data || []);
//     } catch (err) {
//       console.log('Leave fetch error:', err.response?.data || err);
//     } finally {
//       setLoading(false);
//     }
//   };


//   const sortedLeaves = [...leaves].sort(
//     (a, b) => new Date(a.applied_at) - new Date(b.applied_at)
//   );

//   const chartData = {
//     labels: sortedLeaves.map(item =>
//       new Date(item.applied_at).toLocaleDateString('en-GB', {
//         day: '2-digit',
//         month: 'short',
//       })
//     ),
//     datasets: [
//       {
//         data: sortedLeaves.map(item => parseFloat(item.total_days)),
//         strokeWidth: 2,
//       },
//     ],
//   };

//   const totalRequests = sortedLeaves.length;

//   const totalDaysTaken = sortedLeaves.reduce(
//     (sum, item) => sum + parseFloat(item.total_days),
//     0
//   );

//   const latestLeave =
//     sortedLeaves.length > 0
//       ? new Date(sortedLeaves[sortedLeaves.length - 1].applied_at)
//         .toLocaleDateString('en-GB', {
//           day: '2-digit',
//           month: 'short',
//           year: 'numeric',
//         })
//       : null;



//   return (
//     <ScrollView style={styles.container}>



//       <View style={styles.carouselWrapper}>
//         <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>

//           {/* Y Axis Title */}
//           <View style={{
//             position: 'absolute',
//             left: -5,
//             top: '40%',
//             transform: [{ rotate: '-90deg' }],
//           }}>
//             <Text style={{ fontSize: 12, color: '#6B7280' }}>
//               Days Taken
//             </Text>
//           </View>

//           {sortedLeaves.length > 0 && (
//             <LineChart
//               data={chartData}
//               width={width * 1}
//               height={200}
//               yAxisSuffix="d"
//               yAxisInterval={1}
//               withInnerLines={true}
//               withOuterLines={true}
//               withVerticalLabels={true}
//               withHorizontalLabels={true}
//               chartConfig={{
//                 backgroundColor: '#ffffff',
//                 backgroundGradientFrom: '#ffffff',
//                 backgroundGradientTo: '#ffffff',
//                 decimalPlaces: 0,
//                 color: (opacity = 1) => `rgba(191, 204, 37, ${opacity})`,
//                 labelColor: () => '#374151',
//                 propsForBackgroundLines: {
//                   stroke: '#E5E7EB',
//                 },
//                 propsForDots: {
//                   r: '4',
//                   strokeWidth: '2',
//                   stroke: '#bfcc25',
//                 },
//               }}
//               bezier
//             />
//           )}

//           {/* X Axis Title */}
//           <Text style={{
//             fontSize: hp('1.8%'),
//             color: '#6B7280',
//             fontWeight:'600',
//             backgroundColor:'white',
//             marginTop:hp('2%'),
//             marginBottom:hp('1%')
//           }}>
//             "Leave Applied Dates"
//           </Text>

//         </View>
//       </View>



//       {/* <View style={styles.dotsContainer}>
//         {leavePages.map((_, index) => (
//           <View
//             key={index}
//             style={[styles.dot, page === index && styles.activeDot]}
//           />
//         ))}
//       </View>  */}




//       <View style={styles.buttonRow}>
//         <Button
//           mode="contained"
//           onPress={() => navigation.navigate('LeaveForm')}
//           style={styles.paperButton}
//           labelStyle={styles.paperButtonText}
//           buttonColor='#bfcc25'
//         >
//           Apply Leave
//         </Button>

//         <Button
//           mode="outlined"
//           onPress={() => navigation.navigate('LeaveHistory')}
//           style={styles.paperButton}
//           labelStyle={styles.paperButtonTextOutline}
//         >
//           Leave History
//         </Button>
//       </View>



//       <View style={styles.sectionCard}>
//         <TouchableOpacity
//           onPress={() => setShowTeacherLeaves(!showTeacherLeaves)}
//           style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
//         >
//           <Text style={styles.sectionTitle}>Teachers on Leave</Text>
//           <Ionicons
//             name={showTeacherLeaves ? 'chevron-up' : 'chevron-down'}
//             size={22}
//             color="#374151"
//           />
//         </TouchableOpacity>

//         {showTeacherLeaves && (
//           <FlatList
//             data={teacherLeaves}
//             keyExtractor={(_, index) => index.toString()}
//             scrollEnabled={false}
//             ItemSeparatorComponent={() => <View style={styles.separator} />}
//             renderItem={({ item }) => (
//               <View style={styles.detailItem}>
//                 <View style={styles.avatar}>
//                   <Text style={styles.avatarText}>{getInitials(item.name)}</Text>
//                 </View>
//                 <View>
//                   <Text style={styles.detailName}>{item.name}</Text>
//                   <Text style={styles.detailText}>
//                     {item.leaveType} • {item.date}
//                   </Text>
//                 </View>
//               </View>
//             )}
//           />
//         )}
//       </View>

//       <View style={styles.sectionCard}>
//         <Text style={styles.sectionTitle}>Upcoming Holidays</Text>
//         {holidays.map((item, index) => (
//           <View key={index}>
//             <View style={styles.detailItem}>
//               <View style={styles.avatarTwo}>
//                 <Text style={styles.avatarTwoText}>{item.date.split(', ')[0]}</Text>
//               </View>
//               <View>
//                 <Text style={styles.holidayTitle}>{item.title}</Text>
//                 <Text style={styles.holidayDate}>{item.date}</Text>
//               </View>
//             </View>
//             {index !== holidays.length - 1 && <View style={styles.separator} />}
//           </View>
//         ))}
//       </View>
//     </ScrollView>
//   )
// }

// export default LeaveScreen


// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//     padding: 0,
//   },
//   carouselWrapper: {
//     backgroundColor: 'white',
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop:hp('2%')
//   },
//   arrowButton: {
//     paddingHorizontal: wp('2%'),
//   },
//   pagerView: {
//     flex: 1,
//     height: hp('22%'),
//   },
//   page: {
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   leaveCard: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: wp('3%'),
//     padding: wp('5%'),
//     alignItems: 'center',
//     width: wp('65%'),
//   },
//   leaveUsed: {
//     fontSize: wp('4%'),
//     fontWeight: '600',
//     color: '#111827',
//   },
//   leaveType: {
//     fontSize: wp('4%'),
//     marginTop: hp('1.5%'),
//     color: '#374151',
//     fontWeight: '500',
//   },
//   dotsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginVertical: hp('1%'),
//   },
//   dot: {
//     width: wp('1%'),
//     height: wp('1%'),
//     borderRadius: wp('1%'),
//     backgroundColor: '#D1D5DB',
//     marginHorizontal: wp('1%'),
//   },
//   activeDot: {
//     backgroundColor: '#bfcc25',
//   },

//   buttonRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-evenly',
//     alignItems: 'center',
//     marginTop: hp('1.5%'),
//     marginBottom: hp('1%'),
//   },

//   paperButton: {
//     width: wp('40%'),
//     borderRadius: wp('1.2%'),
//     borderColor: '#bfcc25',
//   },

//   paperButtonText: {
//     fontSize: hp('1.6%'),
//     fontWeight: '400',
//     color: '#fff',
//   },

//   paperButtonTextOutline: {
//     fontSize: hp('1.6%'),
//     fontWeight: '400',
//     color: '#bfcc25',
//   },

//   actionButton: {
//     backgroundColor: '#bfcc25',
//     paddingVertical: hp('1%'),
//     paddingHorizontal: wp('8%'),
//     borderRadius: wp('1.2%'),
//   },

//   actionButtonOutline: {
//     borderWidth: 1.5,
//     borderColor: '#bfcc25',
//     paddingVertical: hp('1.3%'),
//     paddingHorizontal: wp('8%'),
//     borderRadius: wp('1.2%'),
//   },

//   buttonText: {
//     color: '#FFFFFF',
//     fontSize: wp('3.5%'),
//     fontWeight: '400',
//   },

//   buttonTextOutline: {
//     color: '#bfcc25',
//     fontSize: wp('3.5%'),
//     fontWeight: '400',
//   },

//   sectionCard: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: wp('3%'),
//     padding: wp('4%'),
//     marginTop: hp('2%'),
//   },
//   sectionTitle: {
//     fontSize: wp('4%'),
//     fontWeight: '500',
//     marginBottom: hp('2%'),
//     color: '#000000ff',
//   },
//   detailItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: wp('3%'),
//     paddingVertical: hp('1%'),
//   },
//   detailName: {
//     fontSize: wp('4%'),
//     fontWeight: '600',
//     color: 'black',
//   },
//   detailText: {
//     fontSize: wp('3.5%'),
//     color: '#75819bff',
//     marginTop: hp('0.5%'),
//   },
//   holidayTitle: {
//     fontSize: wp('4%'),
//     fontWeight: '500',
//     color: '#1F2937',
//   },
//   holidayDate: {
//     fontSize: wp('3.5%'),
//     color: '#6B7280',
//     marginTop: hp('0.5%'),
//   },
//   separator: {
//     height: 1,
//     backgroundColor: '#E5E7EB',
//     marginVertical: hp('0.5%'),
//   },
//   avatar: {
//     width: wp('11%'),
//     height: wp('11%'),
//     borderRadius: wp('1.5%'),
//     backgroundColor: '#bfcc25',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   avatarTwo: {
//     width: wp('11%'),
//     height: wp('11%'),
//     borderRadius: wp('1.5%'),
//     backgroundColor: '#bfcc25',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   avatarText: {
//     fontSize: hp('2%'),
//     fontWeight: '700',
//     color: 'white',
//   },
//   avatarTwoText: {
//     fontSize: hp('2%'),
//     fontWeight: '700',
//     color: 'white',
//   },
// })





import React, { useRef, useState, useLayoutEffect, useEffect } from 'react'
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Dimensions,
  ScrollView,
} from 'react-native'
import PagerView from 'react-native-pager-view'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { Ionicons } from '@expo/vector-icons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen'
import { Button } from 'react-native-paper'
import { LineChart } from 'react-native-chart-kit';
import API from '../api/axios';

const { width } = Dimensions.get('window')

const leavePages = [
  { type: 'Annual Leave', used: 4, total: 12 },
  { type: 'Casual Leave', used: 2, total: 6 },
  { type: 'Compassionate Leave', used: 1, total: 3 },
  { type: 'Examination Leave', used: 0, total: 4 },
  { type: 'Married Leave', used: 1, total: 2 },
  { type: 'Medical Leave', used: 3, total: 6 },
  { type: 'Paternity Leave', used: 1, total: 2 },
  { type: 'Sick Leave', used: 2, total: 5 },
  { type: 'Unpaid Leave', used: 0, total: 10 },
]

const teacherLeaves = [
  { name: 'Tr. Aye Aye', leaveType: 'Medical', date: 'July 22, 2025' },
  { name: 'Tr. Kyaw Kyaw', leaveType: 'Annual', date: 'July 23, 2025' },
  { name: 'Tr. Thida', leaveType: 'Sick', date: 'July 22, 2025' },
]

const holidays = [
  { title: "New Year's Day", date: 'Wed, Jan 1' },
  { title: 'Union Day', date: 'Fri, Feb 12' },
  { title: "Peasants' Day", date: 'Sun, Mar 2' },
  { title: 'Armed Forces Day', date: 'Sat, Mar 27' },
  { title: 'Thingyan Festival', date: 'Mon, Apr 13' },
  { title: 'Labour Day', date: 'Wed, May 1' },
  { title: "Buddha's Birthday", date: 'Thu, May 23' },
  { title: "Martyrs’ Day", date: 'Thu, Jul 19' },
  { title: 'Independence Day', date: 'Fri, Jan 4' },
  { title: 'National Day', date: 'Sun, Dec 26' },
  { title: 'Christmas Day', date: 'Mon, Dec 25' },
]

// 🔴 DUMMY DATA FOR CHART - Add this constant
const DUMMY_LEAVE_DATA = [
  { applied_at: '2025-07-01T00:00:00.000Z', total_days: '1.5' },
  { applied_at: '2025-07-05T00:00:00.000Z', total_days: '2' },
  { applied_at: '2025-07-10T00:00:00.000Z', total_days: '1' },
  { applied_at: '2025-07-15T00:00:00.000Z', total_days: '3' },
  { applied_at: '2025-07-20T00:00:00.000Z', total_days: '0.5' },
  { applied_at: '2025-07-25T00:00:00.000Z', total_days: '2.5' },
  { applied_at: '2025-07-30T00:00:00.000Z', total_days: '1' },
]

const LeaveScreen = ({ navigation }) => {
  const pagerRef = useRef(null)
  const [page, setPage] = useState(0)
  const [showTeacherLeaves, setShowTeacherLeaves] = useState(false)
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => (console.log('press'))} style={{ marginRight: 16 }}>
          {/* <Ionicons name="add-circle-outline" size={33} color="white" /> */}
        </TouchableOpacity>
      ),
    })
  }, [navigation])

  const goToPage = (index) => {
    pagerRef.current.setPage(index)
    setPage(index)
  }

  const getInitials = (name) => {
    return name
      .replace('Tr.', '')
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
  }

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const res = await API.get('/leave-requests');
      setLeaves(res.data || []);
    } catch (err) {
      console.log('Leave fetch error:', err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  // 🔴 Use dummy data instead of API data for the chart
  // const sortedLeaves = [...leaves].sort(
  //   (a, b) => new Date(a.applied_at) - new Date(b.applied_at)
  // );
  
  // 🔴 Replace with dummy data sorted
  const sortedLeaves = [...DUMMY_LEAVE_DATA].sort(
    (a, b) => new Date(a.applied_at) - new Date(b.applied_at)
  );

  const chartData = {
    labels: sortedLeaves.map(item =>
      new Date(item.applied_at).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
      })
    ),
    datasets: [
      {
        data: sortedLeaves.map(item => parseFloat(item.total_days)),
        strokeWidth: 2,
      },
    ],
  };

  const totalRequests = sortedLeaves.length;

  const totalDaysTaken = sortedLeaves.reduce(
    (sum, item) => sum + parseFloat(item.total_days),
    0
  );

  const latestLeave =
    sortedLeaves.length > 0
      ? new Date(sortedLeaves[sortedLeaves.length - 1].applied_at)
        .toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
      : null;

  return (
    <ScrollView style={styles.container}>

      <View style={styles.carouselWrapper}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>

          {/* Y Axis Title */}
          <View style={{
            position: 'absolute',
            left: -5,
            top: '40%',
            transform: [{ rotate: '-90deg' }],
          }}>
            <Text style={{ fontSize: 12, color: '#6B7280' }}>
              Days Taken
            </Text>
          </View>

          {sortedLeaves.length > 0 && (
            <LineChart
              data={chartData}
              width={width * 1}
              height={200}
              yAxisSuffix="d"
              yAxisInterval={1}
              withInnerLines={true}
              withOuterLines={true}
              withVerticalLabels={true}
              withHorizontalLabels={true}
              chartConfig={{
                backgroundColor: '#ffffff',
                backgroundGradientFrom: '#ffffff',
                backgroundGradientTo: '#ffffff',
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(191, 204, 37, ${opacity})`,
                labelColor: () => '#374151',
                propsForBackgroundLines: {
                  stroke: '#E5E7EB',
                },
                propsForDots: {
                  r: '4',
                  strokeWidth: '2',
                  stroke: '#bfcc25',
                },
              }}
              bezier
            />
          )}

          {/* X Axis Title */}
          <Text style={{
            fontSize: hp('1.8%'),
            color: '#6B7280',
            fontWeight:'600',
            backgroundColor:'white',
            marginTop:hp('2%'),
            marginBottom:hp('1%')
          }}>
            "Leave Applied Dates"
          </Text>

        </View>
      </View>

      <View style={styles.buttonRow}>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('LeaveForm')}
          style={styles.paperButton}
          labelStyle={styles.paperButtonText}
          buttonColor='#bfcc25'
        >
          Apply Leave
        </Button>

        <Button
          mode="outlined"
          onPress={() => navigation.navigate('LeaveHistory')}
          style={styles.paperButton}
          labelStyle={styles.paperButtonTextOutline}
        >
          Leave History
        </Button>
      </View>

      <View style={styles.sectionCard}>
        <TouchableOpacity
          onPress={() => setShowTeacherLeaves(!showTeacherLeaves)}
          style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Text style={styles.sectionTitle}>Co-workers on Leave</Text>
          <Ionicons
            name={showTeacherLeaves ? 'chevron-up' : 'chevron-down'}
            size={22}
            color="#374151"
          />
        </TouchableOpacity>

        {showTeacherLeaves && (
          <FlatList
            data={teacherLeaves}
            keyExtractor={(_, index) => index.toString()}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            renderItem={({ item }) => (
              <View style={styles.detailItem}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{getInitials(item.name)}</Text>
                </View>
                <View>
                  <Text style={styles.detailName}>{item.name}</Text>
                  <Text style={styles.detailText}>
                    {item.leaveType} • {item.date}
                  </Text>
                </View>
              </View>
            )}
          />
        )}
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Upcoming Holidays</Text>
        {holidays.map((item, index) => (
          <View key={index}>
            <View style={styles.detailItem}>
              <View style={styles.avatarTwo}>
                <Text style={styles.avatarTwoText}>{item.date.split(', ')[0]}</Text>
              </View>
              <View>
                <Text style={styles.holidayTitle}>{item.title}</Text>
                <Text style={styles.holidayDate}>{item.date}</Text>
              </View>
            </View>
            {index !== holidays.length - 1 && <View style={styles.separator} />}
          </View>
        ))}
      </View>
    </ScrollView>
  )
}

export default LeaveScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 0,
  },
  carouselWrapper: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop:hp('2%')
  },
  arrowButton: {
    paddingHorizontal: wp('2%'),
  },
  pagerView: {
    flex: 1,
    height: hp('22%'),
  },
  page: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  leaveCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: wp('3%'),
    padding: wp('5%'),
    alignItems: 'center',
    width: wp('65%'),
  },
  leaveUsed: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: '#111827',
  },
  leaveType: {
    fontSize: wp('4%'),
    marginTop: hp('1.5%'),
    color: '#374151',
    fontWeight: '500',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: hp('1%'),
  },
  dot: {
    width: wp('1%'),
    height: wp('1%'),
    borderRadius: wp('1%'),
    backgroundColor: '#D1D5DB',
    marginHorizontal: wp('1%'),
  },
  activeDot: {
    backgroundColor: '#bfcc25',
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: hp('1.5%'),
    marginBottom: hp('1%'),
  },

  paperButton: {
    width: wp('40%'),
    borderRadius: wp('1.2%'),
    borderColor: '#bfcc25',
  },

  paperButtonText: {
    fontSize: hp('1.6%'),
    fontWeight: '400',
    color: '#fff',
  },

  paperButtonTextOutline: {
    fontSize: hp('1.6%'),
    fontWeight: '400',
    color: '#bfcc25',
  },

  actionButton: {
    backgroundColor: '#bfcc25',
    paddingVertical: hp('1%'),
    paddingHorizontal: wp('8%'),
    borderRadius: wp('1.2%'),
  },

  actionButtonOutline: {
    borderWidth: 1.5,
    borderColor: '#bfcc25',
    paddingVertical: hp('1.3%'),
    paddingHorizontal: wp('8%'),
    borderRadius: wp('1.2%'),
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: wp('3.5%'),
    fontWeight: '400',
  },

  buttonTextOutline: {
    color: '#bfcc25',
    fontSize: wp('3.5%'),
    fontWeight: '400',
  },

  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginTop: hp('2%'),
  },
  sectionTitle: {
    fontSize: wp('4%'),
    fontWeight: '500',
    marginBottom: hp('2%'),
    color: '#000000ff',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('3%'),
    paddingVertical: hp('1%'),
  },
  detailName: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: 'black',
  },
  detailText: {
    fontSize: wp('3.5%'),
    color: '#75819bff',
    marginTop: hp('0.5%'),
  },
  holidayTitle: {
    fontSize: wp('4%'),
    fontWeight: '500',
    color: '#1F2937',
  },
  holidayDate: {
    fontSize: wp('3.5%'),
    color: '#6B7280',
    marginTop: hp('0.5%'),
  },
  separator: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: hp('0.5%'),
  },
  avatar: {
    width: wp('11%'),
    height: wp('11%'),
    borderRadius: wp('1.5%'),
    backgroundColor: '#bfcc25',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarTwo: {
    width: wp('11%'),
    height: wp('11%'),
    borderRadius: wp('1.5%'),
    backgroundColor: '#bfcc25',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: hp('2%'),
    fontWeight: '700',
    color: 'white',
  },
  avatarTwoText: {
    fontSize: hp('2%'),
    fontWeight: '700',
    color: 'white',
  },
})