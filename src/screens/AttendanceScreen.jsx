// import React, { useState, useEffect, useLayoutEffect } from 'react';
// import {
//   StyleSheet,
//   Text,
//   View,
//   FlatList,
//   ToastAndroid,
//   Platform,
//   Alert,
//   Switch,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import Icon from 'react-native-vector-icons/Ionicons';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import API from '../api/axios';

// export default function AttendanceScreen() {
//   const [students, setStudents] = useState([]);
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [schoolId, setSchoolId] = useState(null);
//   const navigation = useNavigation();

//   // const schoolId = 1;

//   useEffect(() => {
//     async function fetchUserProfile() {
//       try {
//         const res = await API.get('/teacher/me');
//         setSchoolId(res.data.schoolId);
//         console.log('schoolId',res.data.schoolId);
//       } catch (error) {
//         console.error('Failed to fetch user profile', error);
//       }
//     }
//     fetchUserProfile();
//   }, []);


//    useEffect(() => {
//     async function fetchStudents() {
//       if (!schoolId) return;
//       try {
//         const res = await API.get(`/student/school/${schoolId}`);
//         const formatted = res.data.map((stu, i) => ({
//           id: stu.id.toString(),
//           name: stu.name,
//           roll: `${i + 1}`.padStart(2, '0'),
//           present: null,
//         }));
//         setStudents(formatted);
//       } catch (error) {
//         console.error('Failed to fetch students', error);
//       }
//     }
//     fetchStudents();
//   }, [schoolId]);

//   const toggleAttendance = (id) => {
//     if (isSubmitted) return;

//     setStudents((prev) =>
//       prev.map((stu) =>
//         stu.id === id
//           ? {
//             ...stu,
//             present: stu.present === null ? true : !stu.present,
//           }
//           : stu
//       )
//     );
//   };

//   const handleSubmit = () => {
//     setIsSubmitted(true);
//     if (Platform.OS === 'android') {
//       ToastAndroid.show('Attendance submitted', ToastAndroid.SHORT);
//     } else {
//       Alert.alert('Success', 'Attendance submitted');
//     }
//   };

//   const presentCount = students.filter((stu) => stu.present === true).length;
//   const allMarked = students.every((stu) => stu.present !== null);

//   useLayoutEffect(() => {
//     navigation.setOptions({
//       headerTitle: 'Attendance',
//       headerRight: () => (
//         <Icon
//           name="save-outline"
//           size={26}
//           color={allMarked ? '#bfcc25' : 'black'}
//           style={{ marginRight: 16 }}
//           onPress={() => {
//             if (allMarked) {
//               handleSubmit();
//             } else {
//               Alert.alert('Incomplete', 'Please mark all students before submitting.');
//             }
//           }}
//         />
//       ),
//     });
//   }, [navigation, isSubmitted, allMarked]);

//   const renderItem = ({ item }) => {
//     const initials = item.name
//       .split(' ')
//       .map((word) => word[0])
//       .join('')
//       .toUpperCase()
//       .slice(0, 2);

//     return (
//       <View style={styles.itemContainer}>
//         <View style={styles.avatar}>
//           <Text style={styles.avatarText}>{initials}</Text>
//         </View>
//         <View style={styles.textContainer}>
//           <Text style={styles.title}>{item.name}</Text>
//           <Text style={styles.content}>Roll No: {item.roll}</Text>
//         </View>
//         <View style={styles.switchContainer}>
//           <Text
//             style={[
//               styles.switchLabel,
//               item.present === null
//                 ? styles.unmarkedLabel
//                 : item.present
//                   ? styles.presentLabel
//                   : styles.absentLabel,
//             ]}
//           >
//             {item.present === null ? 'Not marked' : item.present ? 'Present' : 'Absent'}
//           </Text>
//           <Switch
//             value={item.present === true}
//             onValueChange={() => toggleAttendance(item.id)}
//             thumbColor={item.present ? '#bfcc25' : '#ef4444'}
//             trackColor={{ true: '#bbf7d0', false: '#fecaca' }}
//             disabled={isSubmitted}
//           />
//         </View>
//       </View>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={students}
//         keyExtractor={(item) => item.id}
//         renderItem={renderItem}
//         ItemSeparatorComponent={() => <View style={styles.separator} />}
//         contentContainerStyle={{ paddingBottom: hp('2%') }}
//         showsVerticalScrollIndicator={false}
//       />
//       <View style={styles.footer}>
//         <Text style={styles.summary}>
//           Present: {presentCount} / {students.length}
//         </Text>
//         {isSubmitted && (
//           <View style={styles.submittedBanner}>
//             <Text style={styles.submittedText}>Attendance submitted for today</Text>
//           </View>
//         )}
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'white',
//     paddingHorizontal: wp('4%'),
//     paddingTop: hp('0%'),
//     paddingBottom: hp('2%'),
//   },
//   itemContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: hp('2%'),
//   },
//   avatar: {
//     width: wp('10%'),
//     height: wp('10%'),
//     backgroundColor: '#e5e7eb',
//     borderRadius: wp('5%'),
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: wp('3%'),
//   },
//   avatarText: {
//     fontWeight: '600',
//     fontSize: wp('4%'),
//     color: '#374151',
//   },
//   textContainer: {
//     flex: 1,
//   },
//   title: {
//     fontWeight: '600',
//     fontSize: wp('4%'),
//     color: '#111827',
//     marginBottom: hp('0.5%'),
//   },
//   content: {
//     fontSize: wp('3.6%'),
//     color: '#6b7280',
//   },
//   switchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: wp('2%'),
//   },
//   switchLabel: {
//     fontWeight: '500',
//     fontSize: wp('3.3%'),
//   },
//   presentLabel: {
//     color: '#bfcc25',
//   },
//   absentLabel: {
//     color: '#ef4444',
//   },
//   unmarkedLabel: {
//     color: '#6b7280',
//   },
//   separator: {
//     height: 1,
//     backgroundColor: '#f1f5f9',
//   },
//   footer: {
//     alignItems: 'center',
//     marginTop: hp('0.5%'),
//   },
//   summary: {
//     fontSize: wp('3.8%'),
//     fontWeight: '800',
//     backgroundColor: 'white',
//     color: '#111827',
//   },
//   submittedBanner: {
//     marginTop: hp('0.7%'),
//     paddingHorizontal: wp('3%'),
//     paddingVertical: hp('0.8%'),
//     backgroundColor: '',
//     borderRadius: 6,
//   },
//   submittedText: {
//     color: '#bfcc25',
//     fontWeight: '600',
//     fontSize: wp('3.5%'),
//   },
// });


import React, { useState, useEffect, useLayoutEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ToastAndroid,
  Platform,
  Alert,
  Switch,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function AttendanceScreen() {
  const [students, setStudents] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [schoolId, setSchoolId] = useState(null);
  const navigation = useNavigation();

  // Dummy teacher profile (instead of fetching from API)
  useEffect(() => {
    const fetchDummyProfile = async () => {
      await new Promise((r) => setTimeout(r, 300)); // simulate delay
      setSchoolId(101); // dummy school id
      //console.log('schoolId', 101);
    };
    fetchDummyProfile();
  }, []);

  // Dummy student list (instead of fetching from API)
  useEffect(() => {
    if (!schoolId) return;

    const fetchDummyStudents = async () => {
      await new Promise((r) => setTimeout(r, 300)); // simulate delay
      const dummyStudents = [
        { id: '1', name: 'Aye Chan Thar', roll: '01', present: null },
        { id: '2', name: 'Myo Min Htet', roll: '02', present: null },
        { id: '3', name: 'Thiri Lwin', roll: '03', present: null },
        { id: '4', name: 'Soe Moe', roll: '04', present: null },
        { id: '5', name: 'Hnin Ei Ei', roll: '05', present: null },
      ];
      setStudents(dummyStudents);
    };

    fetchDummyStudents();
  }, [schoolId]);

  const toggleAttendance = (id) => {
    if (isSubmitted) return;

    setStudents((prev) =>
      prev.map((stu) =>
        stu.id === id
          ? { ...stu, present: stu.present === null ? true : !stu.present }
          : stu
      )
    );
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    if (Platform.OS === 'android') {
      ToastAndroid.show('Attendance submitted', ToastAndroid.SHORT);
    } else {
      Alert.alert('Success', 'Attendance submitted');
    }
  };

  const presentCount = students.filter((stu) => stu.present === true).length;
  const allMarked = students.every((stu) => stu.present !== null);

  useLayoutEffect(() => {
  navigation.setOptions({
    headerTitle: 'Attendance',
    headerRight: () =>
      !isSubmitted ? (
        <Ionicons
          name="save-outline"
          size={26}
          color={allMarked ? 'white' : '#bfcc25'}
          style={{ marginRight: 16 }}
          onPress={() => {
            if (allMarked) {
              handleSubmit();
            } else {
              Alert.alert('Incomplete', 'Please mark all students before submitting.');
            }
          }}
        />
      ) : null,
  });
}, [navigation, isSubmitted, allMarked]);

  const renderItem = ({ item }) => {
    const initials = item.name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    return (
      <View style={styles.itemContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.content}>Roll No: {item.roll}</Text>
        </View>
        <View style={styles.switchContainer}>
          <Text
            style={[
              styles.switchLabel,
              item.present === null
                ? styles.unmarkedLabel
                : item.present
                  ? styles.presentLabel
                  : styles.absentLabel,
            ]}
          >
            {item.present === null ? 'Not marked' : item.present ? 'Present' : 'Absent'}
          </Text>
          <Switch
            value={item.present === true}
            onValueChange={() => toggleAttendance(item.id)}
            thumbColor={item.present ? '#bfcc25' : '#f70707ff'}
            trackColor={{ true: '#bbf7d0', false: '#fecaca' }}
            disabled={isSubmitted}
          />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={{ paddingBottom: hp('2%') }}
        showsVerticalScrollIndicator={false}
      />
      <View style={styles.footer}>
        <Text style={styles.summary}>
          Present: {presentCount} / {students.length}
        </Text>
        {isSubmitted && (
          <View style={styles.submittedBanner}>
            <Text style={styles.submittedText}>Attendance submitted for today</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: wp('4%'),
    paddingTop: hp('0%'),
    paddingBottom: hp('2%'),
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp('2%'),
  },
  avatar: {
    width: wp('11%'),
    height: wp('11%'),
    backgroundColor: '#bfcc25',
    borderRadius: wp('1.5%'),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp('3%'),
  },
  avatarText: {
    fontWeight: '600',
    fontSize: hp('2%'),
    color: 'white',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontWeight: '600',
    fontSize: wp('4%'),
    color: '#111827',
    marginBottom: hp('0.5%'),
  },
  content: {
    fontSize: wp('3.6%'),
    color: '#6b7280',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('2%'),
  },
  switchLabel: {
    fontWeight: '500',
    fontSize: wp('3.3%'),
  },
  presentLabel: {
    color: '#bfcc25',
  },
  absentLabel: {
    color: '#ef4444',
  },
  unmarkedLabel: {
    color: '#6b7280',
  },
  separator: {
    height: 1,
    backgroundColor: '#f1f5f9',
  },
  footer: {
    alignItems: 'center',
    marginTop: hp('0.5%'),
  },
  summary: {
    fontSize: wp('3.8%'),
    fontWeight: '800',
    backgroundColor: 'white',
    color: '#111827',
  },
  submittedBanner: {
    marginTop: hp('0.7%'),
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('0.8%'),
    backgroundColor: '',
    borderRadius: 6,
  },
  submittedText: {
    color: '#bfcc25',
    fontWeight: '600',
    fontSize: wp('3.5%'),
  },
});
