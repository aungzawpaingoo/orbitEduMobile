// import React, { useEffect, useState } from 'react';
// import {
//   StyleSheet,
//   Text,
//   View,
//   FlatList,
//   ActivityIndicator,
//   RefreshControl,
//   TouchableOpacity,
// } from 'react-native';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import { useNavigation } from '@react-navigation/native';
// import API from '../api/axios'
// import { TextInput } from 'react-native-paper';

// const AnnouncementsScreen = () => {
//   const [announcements, setAnnouncements] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
// const [searchText, setSearchText] = useState('');
// const [filteredAnnouncements, setFilteredAnnouncements] = useState([]);

//   const navigation = useNavigation();

//   // const dummyData = [
//   //   {
//   //     _id: '1',
//   //     title: 'School Reopens',
//   //     message: 'School will reopen on Monday with normal classes.',
//   //     postedAt: new Date().toISOString(),
//   //   },
//   //   {
//   //     _id: '2',
//   //     title: 'Parent Meeting',
//   //     message: 'A parent-teacher meeting will be held this Friday.',
//   //     postedAt: new Date().toISOString(),
//   //   },
//   //   {
//   //     _id: '3',
//   //     title: 'Exam Schedule Released',
//   //     message: 'Final term exam schedule has been released.',
//   //     postedAt: new Date().toISOString(),
//   //   },
//   //   {
//   //     _id: '4',
//   //     title: 'Library Update',
//   //     message: 'New books have been added to the school library.',
//   //     postedAt: new Date().toISOString(),
//   //   },
//   //   {
//   //     _id: '5',
//   //     title: 'Holiday Notice',
//   //     message: 'The school will be closed next Wednesday for a public holiday.',
//   //     postedAt: new Date().toISOString(),
//   //   },
//   //   {
//   //     _id: '6',
//   //     title: 'Sports Day',
//   //     message: 'Annual Sports Day will be held on the 25th of this month.',
//   //     postedAt: new Date().toISOString(),
//   //   },
//   //   {
//   //     _id: '7',
//   //     title: 'Field Trip',
//   //     message: 'Grade 9 students will go on a field trip this Saturday.',
//   //     postedAt: new Date().toISOString(),
//   //   },
//   //   {
//   //     _id: '8',
//   //     title: 'Vaccination Drive',
//   //     message: 'A COVID-19 vaccination drive will be conducted on campus.',
//   //     postedAt: new Date().toISOString(),
//   //   },
//   //   {
//   //     _id: '9',
//   //     title: 'Uniform Policy',
//   //     message: 'Students must wear the new uniform starting next week.',
//   //     postedAt: new Date().toISOString(),
//   //   },
//   //   {
//   //     _id: '10',
//   //     title: 'Tuition Fees',
//   //     message: 'The deadline for the upcoming term’s tuition fee is July 31st.',
//   //     postedAt: new Date().toISOString(),
//   //   },
//   // ];

//   useEffect(() => {
//   fetchAnnouncements();
// }, []);

// // Fetch announcements from backend
// const fetchAnnouncements = async () => {
//   try {
//     const { data } = await API.get('/announcements/my'); // centralized API call

//     const mappedData = data.map((item) => ({
//       _id: item.id.toString(),
//       title: item.title,
//       message: item.description,
//       postedAt: item.created_at,
//     }));

//     setAnnouncements(mappedData);
//     setFilteredAnnouncements(mappedData);
//   } catch (err) {
//     console.error('Fetch announcements error:', err);
//     Alert.alert('Error', err.response?.data?.message || err.message);
//   } finally {
//     setLoading(false);
//     setRefreshing(false);
//   }
// };

// const handleSearch = (text) => {
//   setSearchText(text);

//   const filtered = announcements.filter((item) =>
//     item.title.toLowerCase().includes(text.toLowerCase()) ||
//     item.message.toLowerCase().includes(text.toLowerCase())
//   );

//   setFilteredAnnouncements(filtered);
// };


//  const onRefresh = () => {
//   setRefreshing(true);
//   fetchAnnouncements();
// };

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
//             <Text style={styles.content}>{item.message}</Text>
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
//         <View style={{ flex: 1, paddingTop: hp('1%') }}>

        

//        <TextInput
//   value={searchText}
//   mode='outlined'
//   onChangeText={handleSearch}
//   activeOutlineColor='#bfcc25'
//   outlineColor='#bfcc25'
//   placeholder="Search announcements..."
//   placeholderTextColor="#9ca3af"
//   style={styles.searchInput}
// />


//         <FlatList
//           //data={announcements}
//           data={filteredAnnouncements}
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
//       </View>
//       )}
//     </View>
//   );
// };

// export default AnnouncementsScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'white',
//     paddingHorizontal: wp('4%'),
//     paddingTop: hp('0%'),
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
//   borderRadius: wp('2%'),
//   paddingHorizontal: wp('0%'),
//   marginBottom: hp('2%'),
//   fontSize: wp('3.8%'),
//   marginTop:hp('1%'),
//   backgroundColor: 'white',
//   height:hp('6%')
// },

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
import { TextInput } from 'react-native-paper';

// Dummy announcements data (matching the structure from API)
const dummyAnnouncements = [
  {
    id: 1,
    title: 'School Reopens',
    description: 'School will reopen on Monday with normal classes.',
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    title: 'Parent Meeting',
    description: 'A parent-teacher meeting will be held this Friday.',
    created_at: new Date().toISOString(),
  },
  {
    id: 3,
    title: 'Exam Schedule Released',
    description: 'Final term exam schedule has been released.',
    created_at: new Date().toISOString(),
  },
  {
    id: 4,
    title: 'Library Update',
    description: 'New books have been added to the school library.',
    created_at: new Date().toISOString(),
  },
  {
    id: 5,
    title: 'Holiday Notice',
    description: 'The school will be closed next Wednesday for a public holiday.',
    created_at: new Date().toISOString(),
  },
  {
    id: 6,
    title: 'Sports Day',
    description: 'Annual Sports Day will be held on the 25th of this month.',
    created_at: new Date().toISOString(),
  },
  {
    id: 7,
    title: 'Field Trip',
    description: 'Grade 9 students will go on a field trip this Saturday.',
    created_at: new Date().toISOString(),
  },
  {
    id: 8,
    title: 'Vaccination Drive',
    description: 'A COVID-19 vaccination drive will be conducted on campus.',
    created_at: new Date().toISOString(),
  },
  {
    id: 9,
    title: 'Uniform Policy',
    description: 'Students must wear the new uniform starting next week.',
    created_at: new Date().toISOString(),
  },
  {
    id: 10,
    title: 'Tuition Fees',
    description: 'The deadline for the upcoming term’s tuition fee is July 31st.',
    created_at: new Date().toISOString(),
  },
];

const AnnouncementsScreen = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filteredAnnouncements, setFilteredAnnouncements] = useState([]);

  const navigation = useNavigation();

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  // Fetch announcements from dummy data
  const fetchAnnouncements = async () => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Map dummy data to match the original structure
      const mappedData = dummyAnnouncements.map((item) => ({
        _id: item.id.toString(),
        title: item.title,
        message: item.description,
        postedAt: item.created_at,
      }));

      setAnnouncements(mappedData);
      setFilteredAnnouncements(mappedData);
    } catch (err) {
      console.error('Fetch announcements error:', err);
      Alert.alert('Error', err.message || 'Failed to fetch announcements');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleSearch = (text) => {
    setSearchText(text);

    const filtered = announcements.filter((item) =>
      item.title.toLowerCase().includes(text.toLowerCase()) ||
      item.message.toLowerCase().includes(text.toLowerCase())
    );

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
            <Text style={styles.content}>{item.message}</Text>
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
        <ActivityIndicator size="large" color="#4f46e5" />
      ) : (
        <View style={{ flex: 1, paddingTop: hp('1%') }}>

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
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={['#4f46e5']}
                tintColor="#4f46e5"
              />
            }
          />
        </View>
      )}
    </View>
  );
};

export default AnnouncementsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: wp('4%'),
    paddingTop: hp('0%'),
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
});