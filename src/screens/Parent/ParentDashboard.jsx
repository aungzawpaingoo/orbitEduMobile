
import React, { useEffect, useState, useCallback, useContext } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, Alert, StatusBar } from 'react-native';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import API from '../../api/axios';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../../context/AuthContext';
import { ProgressChart } from 'react-native-chart-kit';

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

  // 0️⃣ Guard for user loading
  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ textAlign: 'center', marginTop: 50 }}>Loading user...</Text>
      </SafeAreaView>
    );
  }

  const role = user.role?.toLowerCase() || '';
  const isClerk = role === 'clerk';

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
          console.log('Profile', res.data);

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
              : 'data:image/jpeg;base64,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',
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
    width={wp('2%')} // Made slightly thicker to match image
    fill={50} // This would be your attendance percentage variable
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
          <Text style={styles.cardTime}>
            20 Mins
          </Text>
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
          <Text style={styles.navCardText}>
            {'Class Schedules'}
          </Text>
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
    marginBottom:hp('2%')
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
    borderColor: '#bfcc25', // Highlight color for selected student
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

  // Progress Container Styles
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
})
