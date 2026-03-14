// import React, { useEffect, useState } from 'react';
// import {
//   StyleSheet,
//   Text,
//   View,
//   FlatList,
//   ActivityIndicator,
//   RefreshControl,
//   TouchableOpacity,
//   Alert,
// } from 'react-native';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import { useNavigation } from '@react-navigation/native';
// import API from '../../api/axios'
// import { TextInput, Avatar } from 'react-native-paper';

// const ParentAnnouncement = () => {
//   const [announcements, setAnnouncements] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [searchText, setSearchText] = useState('');
//   const [filteredAnnouncements, setFilteredAnnouncements] = useState([]);
//   const [selectedStudent, setSelectedStudent] = useState('Leo');

//   const navigation = useNavigation();

//   const students = [
//     { id: 1, name: 'Leo', grade: 'Grade 2', image: 'https://media.istockphoto.com/id/1399611777/photo/portrait-of-a-smiling-little-brown-haired-boy-looking-at-the-camera-happy-kid-with-good.jpg?s=612x612&w=0&k=20&c=qZ63xODwrnc81wKK0dwc3tOEf2lghkQQKmotbF11q7Q=' },
//     { id: 2, name: 'Mia', grade: 'Grade K', image: 'https://static.vecteezy.com/system/resources/thumbnails/069/394/382/small/joyful-asian-girl-with-ponytails-laughing-resting-chin-on-hands-white-background-free-photo.jpg' },
//     { id: 3, name: 'Baby Alex', grade: 'Nursery', image: 'https://t3.ftcdn.net/jpg/02/84/51/00/360_F_284510053_9EA7vNLlgeZajPOMzaToA8gAOqgDWDtW.jpg' },
//   ];

//   useEffect(() => {
//     fetchAnnouncements();
//   }, []);

//   const fetchAnnouncements = async () => {
//     try {
//       const { data } = await API.get('/announcements/my');

//       const mappedData = data.map((item) => ({
//         _id: item.id.toString(),
//         title: item.title,
//         message: item.description,
//         postedAt: item.created_at,
//         studentName: item.student_name || 'All',
//       }));

//       setAnnouncements(mappedData);
//       setFilteredAnnouncements(mappedData);
//     } catch (err) {
//       console.error('Fetch announcements error:', err);
//       Alert.alert('Error', err.response?.data?.message || err.message);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const handleSearch = (text) => {
//     setSearchText(text);
//     filterAnnouncements(text, selectedStudent);
//   };

//   const handleStudentFilter = (studentName) => {
//     setSelectedStudent(studentName);
//     filterAnnouncements(searchText, studentName);
//   };

//   const filterAnnouncements = (search, student) => {
//     let filtered = announcements;

//     filtered = filtered.filter(item => 
//       item.studentName === student || item.studentName === 'All'
//     );

//     if (search) {
//       filtered = filtered.filter((item) =>
//         item.title.toLowerCase().includes(search.toLowerCase()) ||
//         item.message.toLowerCase().includes(search.toLowerCase())
//       );
//     }

//     setFilteredAnnouncements(filtered);
//   };

//   const onRefresh = () => {
//     setRefreshing(true);
//     fetchAnnouncements();
//   };

//   const renderItem = ({ item }) => {
//     const initials = item.title
//       .split(' ')
//       .map((word) => word[0])
//       .join('')
//       .toUpperCase()
//       .slice(0, 2);

//     return (
//       <TouchableOpacity
//         onPress={() =>
//           navigation.navigate('AnnouncementDetails', { announcement: item })
//         }>
//         <View style={styles.itemContainer}>
//           <View style={styles.avatar}>
//             <Text style={styles.avatarText}>{initials}</Text>
//           </View>
//           <View style={styles.textContainer}>
//             <Text style={styles.title}>{item.title}</Text>
//             <Text style={styles.content} numberOfLines={2}>{item.message}</Text>
//             {item.studentName !== 'All' && (
//               <Text style={styles.studentTag}>For: {item.studentName}</Text>
//             )}
//           </View>
//           <Text style={styles.date}>
//             {new Date(item.postedAt).toLocaleDateString()}
//           </Text>
//         </View>
//       </TouchableOpacity>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       {loading ? (
//         <ActivityIndicator size="large" color="#4f46e5" />
//       ) : (
//         <View style={{ flex: 1 }}>
//           <View style={styles.studentRow}>
//             {students.map((student) => (
//               <TouchableOpacity 
//                 key={student.id} 
//                 onPress={() => handleStudentFilter(student.name)}
//                 style={styles.studentItem}
//               >
//                 <View style={[
//                   styles.imageCircle, 
//                   selectedStudent === student.name && styles.activeImageCircle
//                 ]}>
//                   <Avatar.Image size={wp('16%')} source={{ uri: student.image }} />
//                 </View>
//                 <Text variant="labelSmall" style={styles.studentNameText}>
//                   {`${student.name} - ${student.grade}`}
//                 </Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           <TextInput
//             value={searchText}
//             mode='outlined'
//             onChangeText={handleSearch}
//             activeOutlineColor='#bfcc25'
//             outlineColor='#bfcc25'
//             placeholder="Search announcements..."
//             placeholderTextColor="#9ca3af"
//             style={styles.searchInput}
//           />

//           <FlatList
//             data={filteredAnnouncements}
//             keyExtractor={(item) => item._id}
//             renderItem={renderItem}
//             ItemSeparatorComponent={() => <View style={styles.separator} />}
//             contentContainerStyle={{ paddingBottom: hp('5%') }}
//             showsVerticalScrollIndicator={false}
//             ListEmptyComponent={
//               <View style={styles.emptyContainer}>
//                 <Text style={styles.emptyText}>No announcements found</Text>
//               </View>
//             }
//             refreshControl={
//               <RefreshControl
//                 refreshing={refreshing}
//                 onRefresh={onRefresh}
//                 colors={['#4f46e5']}
//                 tintColor="#4f46e5"
//               />
//             }
//           />
//         </View>
//       )}
//     </View>
//   );
// };

// export default ParentAnnouncement;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'white',
//     paddingHorizontal: wp('4%'),
//   },
//   studentRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     paddingVertical: hp('2.5%'),
//     width: '100%',
//     borderBottomWidth: 1,
//     borderBottomColor: '#F3F4F6',
//   },
//   studentItem: { 
//     alignItems: 'center' 
//   },
//   imageCircle: {
//     padding: 2,
//     marginBottom: 5,
//     borderRadius: wp('100%'),
//     borderWidth: 2,
//     borderColor: '#E5E7EB',
//   },
//   activeImageCircle: { 
//     borderColor: '#bfcc25' 
//   },
//   studentNameText: { 
//     fontWeight: '700', 
//     color: '#374151', 
//     textAlign: 'center',
//     fontSize: wp('3.2%'),
//   },
//   itemContainer: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     paddingVertical: hp('2%'),
//   },
//   avatar: {
//     width: wp('11%'),
//     height: wp('11%'),
//     backgroundColor: '#bfcc25',
//     borderRadius: wp('1.2%'),
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: wp('3%'),
//   },
//   avatarText: {
//     fontWeight: '600',
//     fontSize: wp('4%'),
//     color: 'white',
//   },
//   textContainer: {
//     flex: 1,
//   },
//   searchInput: {
//     borderRadius: wp('2%'),
//     paddingHorizontal: wp('0%'),
//     marginBottom: hp('2%'),
//     fontSize: wp('3.8%'),
//     marginTop: hp('1%'),
//     backgroundColor: 'white',
//     height: hp('6%')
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
//   studentTag: {
//     fontSize: wp('3%'),
//     color: '#bfcc25',
//     fontWeight: '600',
//     marginTop: hp('0.5%'),
//   },
//   date: {
//     fontSize: wp('3%'),
//     color: '#9ca3af',
//     marginLeft: wp('2%'),
//     alignSelf: 'flex-start',
//   },
//   separator: {
//     height: 1,
//     backgroundColor: '#f1f5f9',
//   },
//   emptyContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: hp('10%'),
//   },
//   emptyText: {
//     fontSize: wp('4%'),
//     color: '#9ca3af',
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
  Alert,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import { TextInput, Avatar } from 'react-native-paper';

const ParentAnnouncement = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filteredAnnouncements, setFilteredAnnouncements] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState('Leo');

  const navigation = useNavigation();

  const students = [
    { id: 1, name: 'Leo', grade: 'Grade 2', image: 'https://media.istockphoto.com/id/1399611777/photo/portrait-of-a-smiling-little-brown-haired-boy-looking-at-the-camera-happy-kid-with-good.jpg?s=612x612&w=0&k=20&c=qZ63xODwrnc81wKK0dwc3tOEf2lghkQQKmotbF11q7Q=' },
    { id: 2, name: 'Mia', grade: 'Grade K', image: 'https://static.vecteezy.com/system/resources/thumbnails/069/394/382/small/joyful-asian-girl-with-ponytails-laughing-resting-chin-on-hands-white-background-free-photo.jpg' },
    { id: 3, name: 'Baby Alex', grade: 'Nursery', image: 'https://t3.ftcdn.net/jpg/02/84/51/00/360_F_284510053_9EA7vNLlgeZajPOMzaToA8gAOqgDWDtW.jpg' },
  ];

  // Dummy announcements data
  const dummyAnnouncements = [
    {
      id: 1,
      title: 'Parent-Teacher Meeting',
      description: 'Annual parent-teacher meeting scheduled for next Friday. Please ensure you sign up for a time slot.',
      created_at: '2024-03-15T10:00:00Z',
      student_name: 'All',
    },
    {
      id: 2,
      title: 'Field Trip Permission',
      description: 'Permission slips for the zoo field trip are due by Wednesday. The trip is scheduled for next month.',
      created_at: '2024-03-14T14:30:00Z',
      student_name: 'Leo',
    },
    {
      id: 3,
      title: 'School Closed',
      description: 'School will be closed on Monday for staff development day. No classes will be held.',
      created_at: '2024-03-13T09:15:00Z',
      student_name: 'All',
    },
    {
      id: 4,
      title: 'Science Fair Project',
      description: 'Science fair projects are due next week. Please help your child prepare their presentation board.',
      created_at: '2024-03-12T11:45:00Z',
      student_name: 'Mia',
    },
    {
      id: 5,
      title: 'Book Fair Announcement',
      description: 'The annual book fair will be held in the school library all next week. Parents are welcome to visit.',
      created_at: '2024-03-11T13:20:00Z',
      student_name: 'All',
    },
    {
      id: 6,
      title: 'Nursery Graduation',
      description: 'Baby Alex\'s nursery graduation ceremony will be held on June 15th. More details to follow.',
      created_at: '2024-03-10T15:00:00Z',
      student_name: 'Baby Alex',
    },
    {
      id: 7,
      title: 'Swimming Lessons',
      description: 'Swimming lessons for Grade 2 will start next month. Please ensure your child has proper swimwear.',
      created_at: '2024-03-09T08:30:00Z',
      student_name: 'Leo',
    },
    {
      id: 8,
      title: 'Kindergarten Registration',
      description: 'Kindergarten registration for the upcoming academic year is now open. Please visit the office.',
      created_at: '2024-03-08T10:45:00Z',
      student_name: 'Mia',
    },
  ];

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const mappedData = dummyAnnouncements.map((item) => ({
        _id: item.id.toString(),
        title: item.title,
        message: item.description,
        postedAt: item.created_at,
        studentName: item.student_name || 'All',
      }));

      setAnnouncements(mappedData);
      setFilteredAnnouncements(mappedData);
    } catch (err) {
      
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleSearch = (text) => {
    setSearchText(text);
    filterAnnouncements(text, selectedStudent);
  };

  const handleStudentFilter = (studentName) => {
    setSelectedStudent(studentName);
    filterAnnouncements(searchText, studentName);
  };

  const filterAnnouncements = (search, student) => {
    let filtered = announcements;

    filtered = filtered.filter(item => 
      item.studentName === student || item.studentName === 'All'
    );

    if (search) {
      filtered = filtered.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.message.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredAnnouncements(filtered);
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchAnnouncements();
  };

  const renderItem = ({ item }) => {
    const initials = item.title
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    return (
      <TouchableOpacity
        onPress={() =>
          navigation.navigate('AnnouncementDetails', { announcement: item })
        }>
        <View style={styles.itemContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.content} numberOfLines={2}>{item.message}</Text>
            {item.studentName !== 'All' && (
              <Text style={styles.studentTag}>For: {item.studentName}</Text>
            )}
          </View>
          <Text style={styles.date}>
            {new Date(item.postedAt).toLocaleDateString()}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#bfcc25" />
      ) : (
        <View style={{ flex: 1 }}>
          <View style={styles.studentRow}>
            {students.map((student) => (
              <TouchableOpacity 
                key={student.id} 
                onPress={() => handleStudentFilter(student.name)}
                style={styles.studentItem}
              >
                <View style={[
                  styles.imageCircle, 
                  selectedStudent === student.name && styles.activeImageCircle
                ]}>
                  <Avatar.Image size={wp('16%')} source={{ uri: student.image }} />
                </View>
                <Text style={styles.studentNameText}>
                  {`${student.name} - ${student.grade}`}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            value={searchText}
            mode='outlined'
            onChangeText={handleSearch}
            activeOutlineColor='#bfcc25'
            outlineColor='#bfcc25'
            placeholder="Search announcements..."
            placeholderTextColor="#9ca3af"
            style={styles.searchInput}
          />

          <FlatList
            data={filteredAnnouncements}
            keyExtractor={(item) => item._id}
            renderItem={renderItem}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            contentContainerStyle={{ paddingBottom: hp('5%') }}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No announcements found</Text>
              </View>
            }
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={['#bfcc25']}
                tintColor="#bfcc25"
              />
            }
          />
        </View>
      )}
    </View>
  );
};

export default ParentAnnouncement;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: wp('4%'),
  },
  studentRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: hp('2.5%'),
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  studentItem: { 
    alignItems: 'center' 
  },
  imageCircle: {
    padding: 2,
    marginBottom: 5,
    borderRadius: wp('100%'),
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  activeImageCircle: { 
    borderColor: '#bfcc25' 
  },
  studentNameText: { 
    fontWeight: '700', 
    color: '#374151', 
    textAlign: 'center',
    fontSize: wp('3.2%'),
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: hp('2%'),
  },
  avatar: {
    width: wp('11%'),
    height: wp('11%'),
    backgroundColor: '#bfcc25',
    borderRadius: wp('1.2%'),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp('3%'),
  },
  avatarText: {
    fontWeight: '600',
    fontSize: wp('4%'),
    color: 'white',
  },
  textContainer: {
    flex: 1,
  },
  searchInput: {
    borderRadius: wp('2%'),
    paddingHorizontal: wp('0%'),
    marginBottom: hp('2%'),
    fontSize: wp('3.8%'),
    marginTop: hp('1%'),
    backgroundColor: 'white',
    height: hp('6%')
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
  studentTag: {
    fontSize: wp('3%'),
    color: '#bfcc25',
    fontWeight: '600',
    marginTop: hp('0.5%'),
  },
  date: {
    fontSize: wp('3%'),
    color: '#9ca3af',
    marginLeft: wp('2%'),
    alignSelf: 'flex-start',
  },
  separator: {
    height: 1,
    backgroundColor: '#f1f5f9',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp('10%'),
  },
  emptyText: {
    fontSize: wp('4%'),
    color: '#9ca3af',
  },
});