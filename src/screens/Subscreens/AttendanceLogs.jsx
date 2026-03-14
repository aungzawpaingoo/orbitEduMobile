// import React, { useRef, useState, useEffect, useContext } from 'react'
// import {
//   StyleSheet,
//   Text,
//   View,
//   TouchableOpacity,
//   ScrollView,
//   LayoutAnimation,
//   UIManager,
//   Platform,
//   ActivityIndicator,
//   Alert,
// } from 'react-native'
// import PagerView from 'react-native-pager-view'
// import { Ionicons } from '@expo/vector-icons'
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen'
// import { AuthContext } from '../../context/AuthContext'
// import API from '../../api/axios'

// if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
//   UIManager.setLayoutAnimationEnabledExperimental(true)
// }

// /* ===================== HELPERS ===================== */

// const formatTo12Hour = (time) => {
//   if (!time) return '--'

//   const [hourStr, minuteStr] = time.split(':')
//   let hour = parseInt(hourStr, 10)
//   const minute = minuteStr

//   const ampm = hour >= 12 ? 'PM' : 'AM'
//   hour = hour % 12
//   hour = hour === 0 ? 12 : hour // handle midnight (00 → 12)

//   return `${hour}:${minute} ${ampm}`
// }


// const groupAttendance = (rows = []) => {
//   const map = {}

//   rows.forEach((row) => {
//     const dateObj = new Date(row.attendance_date)

//     const year = dateObj.getFullYear()
//     const month = dateObj.toLocaleString('default', { month: 'long' })

//     if (!map[year]) map[year] = {}
//     if (!map[year][month]) map[year][month] = []

//     map[year][month].push({
//       date: row.attendance_date,
//       checkIn: formatTo12Hour(row.check_in_time),
//       checkOut: formatTo12Hour(row.check_out_time),
//       totalHours: row.total_hours || '--',
//     })
//   })

//   return Object.keys(map)
//     .sort((a, b) => b - a)
//     .map((year) => ({
//       year,
//       months: Object.keys(map[year]).map((month) => ({
//         month,
//         days: map[year][month],
//       })),
//     }))
// }


// const getCurrentMonthName = () =>
//   new Date().toLocaleString('default', { month: 'long' })

// /* ===================== COMPONENT ===================== */

// const AttendanceLogs = () => {
//   const pagerRef = useRef(null)

//   const [profileData, setProfileData] = useState(null)
//   const [attendanceData, setAttendanceData] = useState([])
//   const [expandedMap, setExpandedMap] = useState({})
//   const [loading, setLoading] = useState(true)
//   const [currentPage, setCurrentPage] = useState(0)

//   const { user } = useContext(AuthContext)
//   const role = user?.role


//   /* ===================== FETCH PROFILE ===================== */

//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const res = await API.get('/teachers/me')
//         if (res?.data) setProfileData(res.data)
//       } catch (err) {
//         console.log('Profile fetch error:', err)
//       }
//     }

//     fetchProfile()
//   }, [])

//   /* ===================== FETCH ATTENDANCE ===================== */

//   useEffect(() => {
//     const fetchAttendance = async () => {
//       try {
//         setLoading(true)

//         const res = await API.get('/attendance/history')

//         console.log('Log', res)

//         const grouped = groupAttendance(res.data)

//         const currentMonth = getCurrentMonthName()
//         const expandedInit = {}

//         grouped.forEach((yearItem, yIdx) => {
//           const expanded = []
//           yearItem.months.forEach((m, mIdx) => {
//             if (m.month === currentMonth) expanded.push(mIdx)
//           })
//           expandedInit[yIdx] = expanded
//         })

//         setAttendanceData(grouped)
//         setExpandedMap(expandedInit)
//         setCurrentPage(0)

//       } catch (err) {
//         console.log('Attendance fetch error:', err)
//         
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchAttendance()
//   }, [])

//   /* ===================== UI LOGIC ===================== */

//   const toggleMonth = (yearIndex, monthIndex) => {
//     LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
//     setExpandedMap((prev) => {
//       const expanded = [...(prev[yearIndex] || [])]
//       const idx = expanded.indexOf(monthIndex)
//       if (idx !== -1) expanded.splice(idx, 1)
//       else expanded.push(monthIndex)
//       return { ...prev, [yearIndex]: expanded }
//     })
//   }

//   const goToPage = (index) => {
//     if (pagerRef.current && index >= 0 && index < attendanceData.length) {
//       pagerRef.current.setPage(index)
//       setCurrentPage(index)
//     }
//   }

//   const renderDay = (day) => {
//     const dateObj = new Date(day.date)
//     const dateLabel = dateObj.toLocaleDateString('en-US', {
//       weekday: 'short',
//       month: 'short',
//       day: 'numeric',
//     })


    
    

//     return (
//       <View style={styles.dayRow}>
//         <Text style={styles.dateLabel}>{dateLabel}</Text>
//         <Text style={styles.timeText}>{day.checkIn}</Text>
//         <Text style={{ marginHorizontal: 6 }}>—</Text>
//         <Text style={styles.timeText}>{day.checkOut}</Text>
//         <Text style={styles.totalText}>{day.totalHours}</Text>
//       </View>
//     )
//   }

//   const renderMonth = (month, monthIndex, yearIndex) => {
//     const isExpanded = expandedMap[yearIndex]?.includes(monthIndex)

//     return (
//       <View key={monthIndex} style={styles.monthSection}>
//         <TouchableOpacity
//           onPress={() => toggleMonth(yearIndex, monthIndex)}
//           style={styles.monthHeader}
//         >
//           <Text style={styles.monthTitle}>{month.month}</Text>
//           <Ionicons
//             name={isExpanded ? 'chevron-up' : 'chevron-down'}
//             size={wp('5%')}
//             color="#777"
//           />
//         </TouchableOpacity>

//         {isExpanded &&
//           month.days.map((day, i) => (
//             <View key={i}>{renderDay(day)}</View>
//           ))}
//       </View>
//     )
//   }

//   /* ===================== LOADING ===================== */

//   if (loading) {
//     return (
//       <View style={styles.container}>
//         <ActivityIndicator size="large" color="#bfcc25" />
//       </View>
//     )
//   }

//   return (
//     <View style={styles.container}>
//       {/* ===== Header ===== */}
//       <View style={styles.header}>
//         <TouchableOpacity
//           onPress={() => goToPage(currentPage - 1)}
//           disabled={currentPage === 0}
//         >
//           <Ionicons
//             name="chevron-back"
//             size={wp('6%')}
//             color={currentPage === 0 ? '#ccc' : '#333'}
//           />
//         </TouchableOpacity>

//         <View>
//           <Text style={styles.yearText}>
//             {attendanceData[currentPage]?.year}
//           </Text>
//           {profileData && (
//             <Text style={styles.profileText}>
//               {profileData.name}
//             </Text>
//           )}
//         </View>

//         <TouchableOpacity
//           onPress={() => goToPage(currentPage + 1)}
//           disabled={currentPage === attendanceData.length - 1}
//         >
//           <Ionicons
//             name="chevron-forward"
//             size={wp('6%')}
//             color={currentPage === attendanceData.length - 1 ? '#ccc' : '#333'}
//           />
//         </TouchableOpacity>
//       </View>

//       {/* ===== Pager ===== */}
//       <PagerView
//         ref={pagerRef}
//         style={styles.pager}
//         initialPage={0}
//         onPageSelected={(e) => setCurrentPage(e.nativeEvent.position)}
//       >
//         {attendanceData.map((yearItem, yearIndex) => (
//           <ScrollView
//             key={yearIndex}
//             style={styles.page}
//             contentContainerStyle={styles.pageContent}
//           >
//             {yearItem.months.map((month, monthIndex) =>
//               renderMonth(month, monthIndex, yearIndex)
//             )}
//           </ScrollView>
//         ))}
//       </PagerView>
//     </View>
//   )
// }

// export default AttendanceLogs

// /* ===================== STYLES ===================== */

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     paddingTop: hp('2%'),
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: wp('5%'),
//     paddingBottom: hp('1.5%'),
//   },
//   yearText: {
//     fontSize: wp('4.6%'),
//     fontWeight: '800',
//     color: '#111',
//     textAlign: 'center',
//   },
//   profileText: {
//     fontSize: wp('3.2%'),
//     color: '#777',
//     textAlign: 'center',
//   },
//   pager: {
//     flex: 1,
//   },
//   page: {
//     flex: 1,
//   },
//   pageContent: {
//     paddingHorizontal: wp('5%'),
//     paddingBottom: hp('5%'),
//   },
//   monthSection: {
//     marginBottom: hp('2%'),
//   },
//   monthHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingVertical: hp('1%'),
//     borderBottomWidth: 1,
//     borderColor: '#eee',
//   },
//   monthTitle: {
//     fontSize: wp('4.4%'),
//     fontWeight: '700',
//     color: 'black',
//   },
//   dayRow: {
//     flexDirection: 'row',
//     backgroundColor: 'white',
//     paddingVertical: hp('1.4%'),
//     paddingHorizontal: wp('3.5%'),
//     borderBottomWidth: 1,
//     borderColor: '#eee',
//     marginBottom: hp('1.2%'),
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     borderRadius: 8,
//   },
//   dateLabel: {
//     flex: 1.6,
//     color: 'black',
//     fontSize: hp('1.8%'),
//     fontWeight: '500',
//   },
//   timeText: {
//     flex: 1,
//     fontSize: hp('1.8%'),
//     color: '#bfcc25',
//     fontWeight: '500',
//     textAlign: 'center',
//   },
//   totalText: {
//     flex: 1.1,
//     fontSize: hp('1.8%'),
//     color: 'black',
//     textAlign: 'right',
//     fontWeight: '600',
//   },
// })













import React, { useRef, useState, useEffect, useContext } from 'react'
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  LayoutAnimation,
  UIManager,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native'
import PagerView from 'react-native-pager-view'
import { Ionicons } from '@expo/vector-icons'
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen'
import { AuthContext } from '../../context/AuthContext'

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true)
}

/* ===================== DUMMY DATA ===================== */

// Dummy profile data
const dummyProfiles = {
  'teacher1': {
    name: 'John Smith',
    role: 'Teacher',
    user_id: 1
  },
  'teacher2': {
    name: 'Sarah Johnson',
    role: 'Teacher',
    user_id: 2
  },
  'clerk1': {
    name: 'Michael Brown',
    role: 'Clerk',
    user_id: 3
  }
}

// Dummy attendance history data
const dummyAttendanceHistory = {
  'teacher1': [
    {
      attendance_date: '2026-03-15',
      check_in_time: '09:05:00',
      check_out_time: '17:30:00',
      total_hours: '8.5'
    },
    {
      attendance_date: '2026-03-14',
      check_in_time: '08:55:00',
      check_out_time: '17:15:00',
      total_hours: '8.33'
    },
    {
      attendance_date: '2026-03-13',
      check_in_time: '09:00:00',
      check_out_time: '17:00:00',
      total_hours: '8.0'
    },
    {
      attendance_date: '2026-03-12',
      check_in_time: '08:50:00',
      check_out_time: '17:20:00',
      total_hours: '8.5'
    },
    {
      attendance_date: '2026-03-11',
      check_in_time: '09:10:00',
      check_out_time: '17:45:00',
      total_hours: '8.58'
    },
    {
      attendance_date: '2026-02-28',
      check_in_time: '08:45:00',
      check_out_time: '17:00:00',
      total_hours: '8.25'
    },
    {
      attendance_date: '2026-02-27',
      check_in_time: '09:00:00',
      check_out_time: '17:30:00',
      total_hours: '8.5'
    },
    {
      attendance_date: '2026-02-26',
      check_in_time: '08:55:00',
      check_out_time: '17:15:00',
      total_hours: '8.33'
    },
    {
      attendance_date: '2026-02-25',
      check_in_time: '09:05:00',
      check_out_time: '17:00:00',
      total_hours: '7.92'
    },
    {
      attendance_date: '2026-01-20',
      check_in_time: '08:50:00',
      check_out_time: '17:10:00',
      total_hours: '8.33'
    },
    {
      attendance_date: '2026-01-19',
      check_in_time: '09:00:00',
      check_out_time: '17:00:00',
      total_hours: '8.0'
    },
    {
      attendance_date: '2026-01-18',
      check_in_time: '08:45:00',
      check_out_time: '17:15:00',
      total_hours: '8.5'
    }
  ],
  'teacher2': [
    {
      attendance_date: '2026-03-15',
      check_in_time: '08:50:00',
      check_out_time: '17:15:00',
      total_hours: '8.42'
    },
    {
      attendance_date: '2026-03-14',
      check_in_time: '09:00:00',
      check_out_time: '17:30:00',
      total_hours: '8.5'
    },
    {
      attendance_date: '2026-03-13',
      check_in_time: '08:55:00',
      check_out_time: '17:00:00',
      total_hours: '8.08'
    },
    {
      attendance_date: '2026-02-28',
      check_in_time: '09:10:00',
      check_out_time: '17:20:00',
      total_hours: '8.17'
    },
    {
      attendance_date: '2026-02-27',
      check_in_time: '08:45:00',
      check_out_time: '17:00:00',
      total_hours: '8.25'
    }
  ],
  'clerk1': [
    {
      attendance_date: '2026-03-15',
      check_in_time: '08:45:00',
      check_out_time: '17:00:00',
      total_hours: '8.25'
    },
    {
      attendance_date: '2026-03-14',
      check_in_time: '09:00:00',
      check_out_time: '17:15:00',
      total_hours: '8.25'
    },
    {
      attendance_date: '2026-03-13',
      check_in_time: '08:50:00',
      check_out_time: '17:00:00',
      total_hours: '8.17'
    },
    {
      attendance_date: '2026-03-12',
      check_in_time: '09:05:00',
      check_out_time: '17:30:00',
      total_hours: '8.42'
    },
    {
      attendance_date: '2026-02-29',
      check_in_time: '08:55:00',
      check_out_time: '17:00:00',
      total_hours: '8.08'
    },
    {
      attendance_date: '2026-02-28',
      check_in_time: '09:00:00',
      check_out_time: '17:00:00',
      total_hours: '8.0'
    },
    {
      attendance_date: '2026-02-27',
      check_in_time: '08:50:00',
      check_out_time: '17:10:00',
      total_hours: '8.33'
    },
    {
      attendance_date: '2026-01-25',
      check_in_time: '09:00:00',
      check_out_time: '17:00:00',
      total_hours: '8.0'
    },
    {
      attendance_date: '2026-01-24',
      check_in_time: '08:45:00',
      check_out_time: '17:15:00',
      total_hours: '8.5'
    },
    {
      attendance_date: '2026-01-23',
      check_in_time: '09:00:00',
      check_out_time: '17:30:00',
      total_hours: '8.5'
    }
  ]
}

/* ===================== HELPERS ===================== */

const formatTo12Hour = (time) => {
  if (!time) return '--'

  const [hourStr, minuteStr] = time.split(':')
  let hour = parseInt(hourStr, 10)
  const minute = minuteStr

  const ampm = hour >= 12 ? 'PM' : 'AM'
  hour = hour % 12
  hour = hour === 0 ? 12 : hour // handle midnight (00 → 12)

  return `${hour}:${minute} ${ampm}`
}


const groupAttendance = (rows = []) => {
  const map = {}

  rows.forEach((row) => {
    const dateObj = new Date(row.attendance_date)

    const year = dateObj.getFullYear()
    const month = dateObj.toLocaleString('default', { month: 'long' })

    if (!map[year]) map[year] = {}
    if (!map[year][month]) map[year][month] = []

    map[year][month].push({
      date: row.attendance_date,
      checkIn: formatTo12Hour(row.check_in_time),
      checkOut: formatTo12Hour(row.check_out_time),
      totalHours: row.total_hours || '--',
    })
  })

  return Object.keys(map)
    .sort((a, b) => b - a)
    .map((year) => ({
      year,
      months: Object.keys(map[year]).map((month) => ({
        month,
        days: map[year][month],
      })),
    }))
}


const getCurrentMonthName = () =>
  new Date().toLocaleString('default', { month: 'long' })

/* ===================== COMPONENT ===================== */

const AttendanceLogs = () => {
  const pagerRef = useRef(null)

  const [profileData, setProfileData] = useState(null)
  const [attendanceData, setAttendanceData] = useState([])
  const [expandedMap, setExpandedMap] = useState({})
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(0)

  const { user } = useContext(AuthContext)
  const role = user?.role


  /* ===================== FETCH PROFILE ===================== */

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Get profile from dummy data
        const profile = dummyProfiles[user?.username];
        if (profile) setProfileData(profile);
      } catch (err) {
        console.log('Profile fetch error:', err)
      }
    }

    if (user?.username) {
      fetchProfile()
    }
  }, [user])

  /* ===================== FETCH ATTENDANCE ===================== */

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        setLoading(true)

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000))

        // Get attendance from dummy data based on username
        const userAttendance = dummyAttendanceHistory[user?.username] || dummyAttendanceHistory.teacher1

        console.log('Log', userAttendance)

        const grouped = groupAttendance(userAttendance)

        const currentMonth = getCurrentMonthName()
        const expandedInit = {}

        grouped.forEach((yearItem, yIdx) => {
          const expanded = []
          yearItem.months.forEach((m, mIdx) => {
            if (m.month === currentMonth) expanded.push(mIdx)
          })
          expandedInit[yIdx] = expanded
        })

        setAttendanceData(grouped)
        setExpandedMap(expandedInit)
        setCurrentPage(0)

      } catch (err) {
       
      } finally {
        setLoading(false)
      }
    }

    if (user?.username) {
      fetchAttendance()
    }
  }, [user])

  /* ===================== UI LOGIC ===================== */

  const toggleMonth = (yearIndex, monthIndex) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
    setExpandedMap((prev) => {
      const expanded = [...(prev[yearIndex] || [])]
      const idx = expanded.indexOf(monthIndex)
      if (idx !== -1) expanded.splice(idx, 1)
      else expanded.push(monthIndex)
      return { ...prev, [yearIndex]: expanded }
    })
  }

  const goToPage = (index) => {
    if (pagerRef.current && index >= 0 && index < attendanceData.length) {
      pagerRef.current.setPage(index)
      setCurrentPage(index)
    }
  }

  const renderDay = (day) => {
    const dateObj = new Date(day.date)
    const dateLabel = dateObj.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })

    return (
      <View style={styles.dayRow}>
        <Text style={styles.dateLabel}>{dateLabel}</Text>
        <Text style={styles.timeText}>{day.checkIn}</Text>
        <Text style={{ marginHorizontal: 6 }}>—</Text>
        <Text style={styles.timeText}>{day.checkOut}</Text>
        <Text style={styles.totalText}>{day.totalHours}</Text>
      </View>
    )
  }

  const renderMonth = (month, monthIndex, yearIndex) => {
    const isExpanded = expandedMap[yearIndex]?.includes(monthIndex)

    return (
      <View key={monthIndex} style={styles.monthSection}>
        <TouchableOpacity
          onPress={() => toggleMonth(yearIndex, monthIndex)}
          style={styles.monthHeader}
        >
          <Text style={styles.monthTitle}>{month.month}</Text>
          <Ionicons
            name={isExpanded ? 'chevron-up' : 'chevron-down'}
            size={wp('5%')}
            color="#777"
          />
        </TouchableOpacity>

        {isExpanded &&
          month.days.map((day, i) => (
            <View key={i}>{renderDay(day)}</View>
          ))}
      </View>
    )
  }

  /* ===================== LOADING ===================== */

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#bfcc25" />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      {/* ===== Header ===== */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => goToPage(currentPage - 1)}
          disabled={currentPage === 0}
        >
          <Ionicons
            name="chevron-back"
            size={wp('6%')}
            color={currentPage === 0 ? '#ccc' : '#333'}
          />
        </TouchableOpacity>

        <View>
          <Text style={styles.yearText}>
            {attendanceData[currentPage]?.year}
          </Text>
          {profileData && (
            <Text style={styles.profileText}>
              {profileData.name}
            </Text>
          )}
        </View>

        <TouchableOpacity
          onPress={() => goToPage(currentPage + 1)}
          disabled={currentPage === attendanceData.length - 1}
        >
          <Ionicons
            name="chevron-forward"
            size={wp('6%')}
            color={currentPage === attendanceData.length - 1 ? '#ccc' : '#333'}
          />
        </TouchableOpacity>
      </View>

      {/* ===== Pager ===== */}
      <PagerView
        ref={pagerRef}
        style={styles.pager}
        initialPage={0}
        onPageSelected={(e) => setCurrentPage(e.nativeEvent.position)}
      >
        {attendanceData.map((yearItem, yearIndex) => (
          <ScrollView
            key={yearIndex}
            style={styles.page}
            contentContainerStyle={styles.pageContent}
          >
            {yearItem.months.map((month, monthIndex) =>
              renderMonth(month, monthIndex, yearIndex)
            )}
          </ScrollView>
        ))}
      </PagerView>
    </View>
  )
}

export default AttendanceLogs

/* ===================== STYLES ===================== */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: hp('2%'),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp('5%'),
    paddingBottom: hp('1.5%'),
  },
  yearText: {
    fontSize: wp('4.6%'),
    fontWeight: '800',
    color: '#111',
    textAlign: 'center',
  },
  profileText: {
    fontSize: wp('3.2%'),
    color: '#777',
    textAlign: 'center',
  },
  pager: {
    flex: 1,
  },
  page: {
    flex: 1,
  },
  pageContent: {
    paddingHorizontal: wp('5%'),
    paddingBottom: hp('5%'),
  },
  monthSection: {
    marginBottom: hp('2%'),
  },
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp('1%'),
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  monthTitle: {
    fontSize: wp('4.4%'),
    fontWeight: '700',
    color: 'black',
  },
  dayRow: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: hp('1.4%'),
    paddingHorizontal: wp('3.5%'),
    borderBottomWidth: 1,
    borderColor: '#eee',
    marginBottom: hp('1.2%'),
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 8,
  },
  dateLabel: {
    flex: 1.6,
    color: 'black',
    fontSize: hp('1.8%'),
    fontWeight: '500',
  },
  timeText: {
    flex: 1,
    fontSize: hp('1.8%'),
    color: '#bfcc25',
    fontWeight: '500',
    textAlign: 'center',
  },
  totalText: {
    flex: 1.1,
    fontSize: hp('1.8%'),
    color: 'black',
    textAlign: 'right',
    fontWeight: '600',
  },
})