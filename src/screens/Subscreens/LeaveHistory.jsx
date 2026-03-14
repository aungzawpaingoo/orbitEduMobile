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
// import API from '../../api/axios';

// const LeaveHistory = () => {
//   const [leaves, setLeaves] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   const navigation = useNavigation();

  


//   useEffect(() => {
//   fetchLeaves();
// }, []);

// const fetchLeaves = async () => {
//   try {
//     setLoading(true);
//     const res = await API.get('/leave-requests');
//     setLeaves(res.data || []);
//     console.log('Leave Data',res.data);
//   } catch (err) {
//     console.log('Leave fetch error:', err.response?.data || err);
//   } finally {
//     setLoading(false);
//   }
// };



//   const onRefresh = async () => {
//   try {
//     setRefreshing(true);
//     const res = await API.get('/leave-requests');
//     setLeaves(res.data || []);
//   } catch (err) {
//     console.log('Leave refresh error:', err);
//   } finally {
//     setRefreshing(false);
//   }
// };





//  const renderItem = ({ item }) => {
//   const dateObj = new Date(item.start_date);
//   const month = dateObj.toLocaleString('default', { month: 'short' });
//   const day = dateObj.getDate();
//   const weekday = dateObj.toLocaleString('default', { weekday: 'short' });

//   return (
//     <TouchableOpacity disabled>
//       <View style={styles.itemContainer}>
//         <View style={styles.textContainer}>
//           <Text style={styles.title}>{item.leave_type} Leave</Text>
//           <Text style={styles.content}>Status: {item.status}</Text>
//           <Text style={styles.content}>Approval Person: {item.id}</Text>
//         </View>

//         <View style={styles.calendarAvatar}>
//           <Text style={styles.monthText}>{month}</Text>
//           <Text style={styles.dayText}>{day}</Text>
//           <Text style={styles.weekdayText}>{weekday}</Text>
//         </View>
//       </View>
//     </TouchableOpacity>
//   );
// };


//   return (
//     <View style={styles.container}>
//                     <StatusBar backgroundColor="#bfcc25" barStyle="light-content"></StatusBar>
      
//       {loading ? (
//         <ActivityIndicator size="large" color="#4f46e5" />
        
//       ) : (
//         <FlatList
//           data={leaves}
//           keyExtractor={(item) => item.id.toString()}
//           renderItem={renderItem}
//           ItemSeparatorComponent={() => <View style={styles.separator} />}
//           contentContainerStyle={{ paddingBottom: hp('5%') }}
//           showsVerticalScrollIndicator={false}
//           refreshControl={
//             <RefreshControl
//               refreshing={refreshing}
//               onRefresh={onRefresh}
//               colors={['#bfcc25']}
//               tintColor="#bfcc25"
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







import React, { useEffect, useState, useContext } from 'react';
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
import { AuthContext } from '../../context/AuthContext';

// Dummy leave requests data
const dummyLeaveRequests = {
  'teacher1': [
    { 
      id: 1, 
      leave_type: 'Annual', 
      status: 'Approved', 
      start_date: '2024-02-15',
    },
    { 
      id: 2, 
      leave_type: 'Sick', 
      status: 'Pending', 
      start_date: '2024-03-10',
    },
    { 
      id: 3, 
      leave_type: 'Casual', 
      status: 'Rejected', 
      start_date: '2024-01-05',
    },
    { 
      id: 4, 
      leave_type: 'Annual', 
      status: 'Approved', 
      start_date: '2023-12-20',
    },
  ],
  'teacher2': [
    { 
      id: 5, 
      leave_type: 'Sick', 
      status: 'Approved', 
      start_date: '2024-02-01',
    },
    { 
      id: 6, 
      leave_type: 'Casual', 
      status: 'Pending', 
      start_date: '2024-03-15',
    },
  ],
  'clerk1': [
    { 
      id: 7, 
      leave_type: 'Annual', 
      status: 'Approved', 
      start_date: '2024-02-10',
    },
    { 
      id: 8, 
      leave_type: 'Sick', 
      status: 'Pending', 
      start_date: '2024-03-05',
    },
    { 
      id: 9, 
      leave_type: 'Casual', 
      status: 'Approved', 
      start_date: '2024-01-20',
    },
  ]
};

const LeaveHistory = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { user } = useContext(AuthContext);

  const navigation = useNavigation();

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Get leaves based on logged-in user
      const userLeaves = dummyLeaveRequests[user?.username] || [];
      setLeaves(userLeaves);
      console.log('Leave Data', userLeaves);
    } catch (err) {
      console.log('Leave fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const userLeaves = dummyLeaveRequests[user?.username] || [];
      setLeaves(userLeaves);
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