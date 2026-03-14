// import React, { useEffect, useState } from 'react';
// import {
//   StyleSheet,
//   Text,
//   View,
//   FlatList,
//   ActivityIndicator,
//   RefreshControl,
//   TouchableOpacity,
//   StatusBar,
// } from 'react-native';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import { useNavigation } from '@react-navigation/native';

// const LeaveHistory = () => {
//   const [leaves, setLeaves] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   const navigation = useNavigation();

//   const dummyData = [
//   { _id: '1', title: 'Annual Leave', approvedBy: 'Manager A', date: '2025-09-26' },
//   { _id: '2', title: 'Sick Leave', approvedBy: 'Manager B', date: '2025-10-28' },
//   { _id: '3', title: 'Maternity Leave', approvedBy: 'HR Department', date: '2025-09-15' },
//   { _id: '4', title: 'Casual Leave', approvedBy: 'Manager C', date: '2025-11-03' },
//   { _id: '5', title: 'Paternity Leave', approvedBy: 'HR Department', date: '2025-10-10' },
//   { _id: '6', title: 'Bereavement Leave', approvedBy: 'Manager D', date: '2025-09-30' },
//   { _id: '7', title: 'Compensatory Leave', approvedBy: 'Manager E', date: '2025-11-12' },
//   { _id: '8', title: 'Study Leave', approvedBy: 'Manager F', date: '2025-12-05' },
//   { _id: '9', title: 'Unpaid Leave', approvedBy: 'Manager G', date: '2025-10-18' },
//   { _id: '10', title: 'Special Leave', approvedBy: 'HR Department', date: '2025-11-20' },
// ];


//   useEffect(() => {
//     setTimeout(() => {
//       setLeaves(dummyData);
//       setLoading(false);
//     }, 500);
//   }, []);

//   const onRefresh = () => {
//     setRefreshing(true);
//     setTimeout(() => {
//       setLeaves(dummyData);
//       setRefreshing(false);
//     }, 500);
//   };

//   const renderItem = ({ item }) => {
//     const dateObj = new Date(item.date);
//     const month = dateObj.toLocaleString('default', { month: 'short' });
//     const day = dateObj.getDate();
//     const weekday = dateObj.toLocaleString('default', { weekday: 'short' });

//     return (
//       <TouchableOpacity disabled>
//         <View style={styles.itemContainer}>
//           <View style={styles.textContainer}>
//             <Text style={styles.title}>{item.title}</Text>
//             <Text style={styles.content}>Approved by: {item.approvedBy}</Text>
//           </View>

//           <View style={styles.calendarAvatar}>
//             <Text style={styles.monthText}>{month}</Text>
//             <Text style={styles.dayText}>{day}</Text>
//             <Text style={styles.weekdayText}>{weekday}</Text>
//           </View>
//         </View>

//       </TouchableOpacity>
//     );
//   };

//   return (
//     <View style={styles.container}>
//                     <StatusBar backgroundColor="#bfcc25" barStyle="light-content"></StatusBar>
      
//       {loading ? (
//         <ActivityIndicator size="large" color="#4f46e5" />
        
//       ) : (
//         <FlatList
//           data={leaves}
//           keyExtractor={(item) => item._id}
//           renderItem={renderItem}
//           ItemSeparatorComponent={() => <View style={styles.separator} />}
//           contentContainerStyle={{ paddingBottom: hp('5%') }}
//           showsVerticalScrollIndicator={false}
//           refreshControl={
//             <RefreshControl
//               refreshing={refreshing}
//               onRefresh={onRefresh}
//               colors={['#4f46e5']}
//               tintColor="#4f46e5"
//             />
//           }
//         />
//       )}
//     </View>
//   );
// };

// export default LeaveHistory;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'white',
//     paddingHorizontal: wp('4%'),
//     paddingTop: hp('0%'),
//   },
//   itemContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: hp('2%'),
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
//   separator: {
//     height: 1,
//     backgroundColor: '#f1f5f9',
//   },
//   calendarAvatar: {
//     width: wp('15%'),
//     height: wp('13%'),
//     borderWidth: 1,
//     borderColor: '#e5e7eb',
//     borderRadius: 3,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: hp('2%'),
//     backgroundColor: 'white',
//   },
//   monthText: {
//     color: '#bfcc25',
//     fontSize: hp('1.5%'),
//     fontWeight: '600',
//   },
//   dayText: {
//     fontSize: hp('1.5%'),
//     fontWeight: '700',
//     color: '#111827',
    
//   },
//   weekdayText: {
//     fontSize: hp('1.1%'),
//     color: '#6b7280',
//     paddingBottom: hp('0.2%')
//   },
// });








import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import API from '../../api/axios';

const LeaveHistory = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const navigation = useNavigation();

  


  useEffect(() => {
  fetchLeaves();
}, []);

const fetchLeaves = async () => {
  try {
    setLoading(true);
    const res = await API.get('/leave-requests');
    setLeaves(res.data || []);
    console.log('Leave Data',res.data);
  } catch (err) {
    console.log('Leave fetch error:', err.response?.data || err);
  } finally {
    setLoading(false);
  }
};



  const onRefresh = async () => {
  try {
    setRefreshing(true);
    const res = await API.get('/leave-requests');
    setLeaves(res.data || []);
  } catch (err) {
    console.log('Leave refresh error:', err);
  } finally {
    setRefreshing(false);
  }
};





 const renderItem = ({ item }) => {
  const dateObj = new Date(item.start_date);
  const month = dateObj.toLocaleString('default', { month: 'short' });
  const day = dateObj.getDate();
  const weekday = dateObj.toLocaleString('default', { weekday: 'short' });

  return (
    <TouchableOpacity disabled>
      <View style={styles.itemContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.leave_type} Leave</Text>
          <Text style={styles.content}>Status: {item.status}</Text>
          <Text style={styles.content}>Approval Person: {item.id}</Text>
        </View>

        <View style={styles.calendarAvatar}>
          <Text style={styles.monthText}>{month}</Text>
          <Text style={styles.dayText}>{day}</Text>
          <Text style={styles.weekdayText}>{weekday}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};


  return (
    <View style={styles.container}>
                    <StatusBar backgroundColor="#bfcc25" barStyle="light-content"></StatusBar>
      
      {loading ? (
        <ActivityIndicator size="large" color="#4f46e5" />
        
      ) : (
        <FlatList
          data={leaves}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={{ paddingBottom: hp('5%') }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#bfcc25']}
              tintColor="#bfcc25"
            />
          }
        />
      )}
    </View>
  );
};

export default LeaveHistory;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: wp('4%'),
    paddingTop: hp('0%'),
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp('2%'),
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
  separator: {
    height: 1,
    backgroundColor: '#f1f5f9',
  },
  calendarAvatar: {
    width: wp('15%'),
    height: wp('13%'),
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp('2%'),
    backgroundColor: 'white',
  },
  monthText: {
    color: '#bfcc25',
    fontSize: hp('1.5%'),
    fontWeight: '600',
  },
  dayText: {
    fontSize: hp('1.5%'),
    fontWeight: '700',
    color: '#111827',
    
  },
  weekdayText: {
    fontSize: hp('1.1%'),
    color: '#6b7280',
    paddingBottom: hp('0.2%')
  },
});
