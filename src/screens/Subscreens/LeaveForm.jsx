// import React, { useEffect, useState, useContext } from 'react';
// import { StyleSheet, View, Image, Alert } from 'react-native';
// import { Text, TextInput, Button, useTheme, Card } from 'react-native-paper';
// import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
// import { Dropdown } from 'react-native-element-dropdown';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import API from '../../api/axios';
// import { AuthContext } from '../../context/AuthContext';
// import { useNavigation } from '@react-navigation/native';

// const leaveTypeOptions = [
//   { label: 'Annual', value: 'Annual' },
//   { label: 'Sick', value: 'Sick' },
//   { label: 'Casual', value: 'Casual' },
// ];

// const durationOptions = [
//   { label: 'All Day', value: 'All Day' },
//   { label: 'Morning Half', value: 'Morning Half' },
//   { label: 'Afternoon Half', value: 'Afternoon Half' },
// ];

// const LeaveForm = () => {
//   const theme = useTheme();
//   const navigation = useNavigation();
//   // const { profileData } = useContext(AuthContext);
//   const [profileData, setProfileData] = useState(null);



//   const [leaveType, setLeaveType] = useState(null);
//   const [duration, setDuration] = useState(null);
//   const [message, setMessage] = useState('');
//   const [startDate, setStartDate] = useState(new Date());
//   const [endDate, setEndDate] = useState(new Date());
//   const [approver, setApprover] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [approvers, setApprovers] = useState([]);

//   const fetchApprovers = async () => {
//     try {
//       const res = await API.get('/leave-requests/approver');
//       setApprovers(res.data);
//     } catch (err) {
//       console.log('Approvers fetch error:', err);
//       Alert.alert('Error', 'Failed to load approvers');
//     }
//   };

//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const res = await API.get('/teachers/me');
//         if (res) setProfileData(res.data);
//       } catch (err) {
//         console.log('Profile fetch error:', err);
//       }
//     };

//     fetchProfile();
//   }, []);


//   useEffect(() => {
//     fetchApprovers();
//   }, []);

//   const showDatePicker = (type) => {
//     DateTimePickerAndroid.open({
//       value: type === 'start' ? startDate : endDate,
//       onChange: (event, date) => {
//         if (date) type === 'start' ? setStartDate(date) : setEndDate(date);
//       },
//       mode: 'date',
//       is24Hour: true,
//       accentColor: '#bfcc25',
//     });
//   };

//   const calcTotalDays = () => {
//     const diff = Math.ceil(
//       (endDate.setHours(0, 0, 0, 0) - startDate.setHours(0, 0, 0, 0)) / (1000 * 60 * 60 * 24)
//     );
//     return diff + 1;
//   };

//   const handleSubmit = async () => {

//    // console.log('profileData:', profileData);


//     if (!profileData) {
//       Alert.alert('Please wait', 'Loading your profile data...');
//       return;
//     }

//     const formatDate = (date) => {
//       return date.toISOString().split('T')[0]; // YYYY-MM-DD
//     };




//     if (!leaveType || !duration || !message) {
//       return Alert.alert('Validation', 'Please fill all required fields');
//     }

//     if (!approver?.id) {
//       return Alert.alert('Error', 'Approver not available');
//     }

//     try {
//       setLoading(true);

//       const payload = {
//         user_id: profileData.user_id,
//         approver_id: approver.id,
//         organization_id: profileData.organization_id,
//         branch_id: profileData.branch_id,
//         school_id: profileData.branch_id,
//         leave_type: leaveType,
//         duration,
//         start_date: formatDate(startDate),
//         end_date: formatDate(endDate),
//         total_days: calcTotalDays(),
//         reason: message,
//       };

//       console.log('Leave Request Payload:', payload);

//       await API.post('/leave-requests', payload);

//       Alert.alert('Success', 'Leave request submitted');

//       navigation.goBack();

//       setLeaveType(null);
//       setDuration(null);
//       setMessage('');
//       setStartDate(new Date());
//       setEndDate(new Date());

//     } catch (err) {
//       console.log('Leave submit error:', err.response?.data || err);
//       Alert.alert('Error', err.response?.data?.message || 'Failed to submit leave');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={[styles.container, { backgroundColor: 'white' }]}>


//       {approvers.length > 0 && (
//         <>
//           <Text style={styles.label}>Ask approval from</Text>
//           <Dropdown
//             style={styles.dropdown}
//             placeholderStyle={styles.dropdownPlaceholder}
//             selectedTextStyle={styles.dropdownSelectedText}
//             containerStyle={styles.dropdownContainer}
//             itemTextStyle={styles.dropdownItemText}
//             activeColor="#e7f1f2ff"
//             data={approvers} // state array
//             labelField="name"
//             valueField="id"
//             placeholder="Select approver"
//             value={approver?.id}
//             onChange={item => setApprover(item)}
//           />

//         </>
//       )}

//       {/* Leave Type */}
//       <Text style={styles.label}>Leave Type</Text>
//       <Dropdown
//         style={styles.dropdown}
//         placeholderStyle={styles.dropdownPlaceholder}
//         selectedTextStyle={styles.dropdownSelectedText}
//         containerStyle={styles.dropdownContainer}
//         itemTextStyle={styles.dropdownItemText}
//         activeColor="#e7f1f2ff"
//         data={leaveTypeOptions}
//         labelField="label"
//         valueField="value"
//         placeholder="Select leave type"
//         value={leaveType}
//         onChange={item => setLeaveType(item.value)}
//       />

//       {/* Duration */}
//       <Text style={styles.label}>Duration</Text>
//       <Dropdown
//         style={styles.dropdown}
//         placeholderStyle={styles.dropdownPlaceholder}
//         selectedTextStyle={styles.dropdownSelectedText}
//         containerStyle={styles.dropdownContainer}
//         itemTextStyle={styles.dropdownItemText}
//         activeColor="#e7f1f2ff"
//         data={durationOptions}
//         labelField="label"
//         valueField="value"
//         placeholder="Select duration"
//         value={duration}
//         onChange={item => setDuration(item.value)}
//       />

//       {/* Dates */}
//       <View style={styles.dateRow}>
//         <View style={styles.dateColumn}>
//           <Text style={styles.smallLabel}>Start Date</Text>
//           <Button
//             mode="outlined"
//             icon="calendar"
//             onPress={() => showDatePicker('start')}
//             contentStyle={styles.dateButtonContent}
//             labelStyle={{ color: 'black' }}
//             style={styles.dateButton}
//           >
//             {startDate.toDateString()}
//           </Button>
//         </View>

//         <View style={[styles.dateColumn, { marginLeft: wp('3%') }]}>
//           <Text style={styles.smallLabel}>End Date</Text>
//           <Button
//             mode="outlined"
//             icon="calendar"
//             onPress={() => showDatePicker('end')}
//             contentStyle={styles.dateButtonContent}
//             labelStyle={{ color: 'black' }}
//             style={styles.dateButton}
//           >
//             {endDate.toDateString()}
//           </Button>
//         </View>
//       </View>

//       {/* Message */}
//       <Text style={styles.label}>Reason</Text>
//       <TextInput
//         mode="outlined"
//         outlineColor="#bfcc25"
//         activeOutlineColor="#bfcc25"
//         multiline
//         placeholder="Type your reason..."
//         value={message}
//         onChangeText={setMessage}
//         style={styles.textArea}
//       />

//       {/* Submit */}
//       <Button
//         mode="contained"
//         onPress={handleSubmit}
//         loading={loading}
//         disabled={loading}
//         style={styles.submitButton}
//       >
//         Send Request
//       </Button>

//     </View>
//   );
// };

// export default LeaveForm;



// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingHorizontal: wp('4%'),
//     paddingTop: hp('1%'),
//     paddingBottom: hp('3%'),

//   },

//   /* Labels */
//   label: {
//     marginTop: hp('1%'),
//     marginBottom: hp('1.2%'),
//     color: '#548c91ff',
//     fontSize: wp('4%'),
//     fontWeight: '600',
//   },
//   smallLabel: {
//     marginBottom: hp('0.4%'),
//     fontSize: wp('3.5%'),
//     fontWeight: '500',
//     color: '#548c91ff',
//   },

//   /* Approver card */
//   approverCard: {
//     borderRadius: wp('1.5%'),
//     backgroundColor: '#e7f1f2ff',
//     elevation: 'none',
//     paddingVertical: hp('0.6%'),
//     paddingHorizontal: wp('3%'),
//     height: hp('10%'),
//     justifyContent: 'center',
//     marginBottom: hp('1.2%'),
//   },
//   approverInner: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   avatar: {
//     width: wp('11%'),
//     height: wp('11%'),
//     borderRadius: wp('11%') / 2,
//   },
//   approverTextWrap: {
//     marginLeft: wp('3%'),
//     justifyContent: 'center',
//   },
//   approverName: {
//     fontSize: wp('4%'),
//     fontWeight: '700',
//   },
//   approverRole: {
//     fontSize: wp('3.3%'),
//     color: '#666',
//     marginTop: hp('0.2%'),
//   },

//   /* Chips */
//   chipRow: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     marginTop: hp('0.8%'),

//   },
//   chip: {
//     paddingVertical: hp('0.9%'),
//     paddingHorizontal: wp('3.5%'),
//     borderRadius: wp('5%'),
//     marginRight: wp('3%'),
//     marginBottom: hp('1%'),
//     elevation: 0,
//     borderWidth: 1,
//   },
//   chipText: {
//     fontSize: wp('3.5%'),
//     fontWeight: '600',
//     fontSize: hp('1.6%')
//   },

//   /* Dates */
//   dateRow: {
//     flexDirection: 'row',
//     marginTop: hp('1.2%'),
//   },
//   dateColumn: {
//     flex: 1,
//   },
//   dateButton: {
//     borderRadius: wp('1%'),
//     justifyContent: 'flex-start',
//     backgroundColor: 'white',
//     borderColor: 'lightgray',
//     borderWidth: 1,
//   },
//   dateButtonContent: {
//     paddingVertical: hp('1%'),
//     justifyContent: 'flex-start',
//     color: '#bfcc25',
//   },


//   /* Message */
//   textArea: {
//     marginTop: hp('0.8%'),
//     fontSize: hp('1.8%'),
//     height: hp('18%'),
//     borderRadius: wp('2%'),
//   },

//   /* Submit */
//   submitButton: {
//     marginTop: hp('2%'),
//     borderRadius: wp('1%'),
//     paddingVertical: hp('1%'),
//     backgroundColor: '#bfcc25'
//   },

//   /* Dropdown */
//   dropdown: {
//     height: hp('7%'),
//     borderColor: 'lightgray',
//     borderWidth: 1,
//     borderRadius: wp('1%'),
//     paddingHorizontal: wp('3%'),
//     backgroundColor: '#ffffff',
//     justifyContent: 'center',

//   },

//   dropdownPlaceholder: {
//     fontSize: wp('3.7%'),
//     color: '#999',
//   },

//   dropdownSelectedText: {
//     fontSize: wp('3.9%'),
//     fontWeight: '600',
//     color: '#333',
//   },

//   dropdownContainer: {
//     borderRadius: wp('2%'),
//     marginTop: hp('0.5%'),
//     elevation: 4,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.15,
//     shadowRadius: 5,
//   },

//   dropdownItemText: {
//     fontSize: wp('3.8%'),
//     paddingVertical: hp('1%'),
//   },

// });





import React, { useEffect, useState, useContext } from 'react';
import { StyleSheet, View, Image, Alert } from 'react-native';
import { Text, TextInput, Button, useTheme, Card } from 'react-native-paper';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { Dropdown } from 'react-native-element-dropdown';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { AuthContext } from '../../context/AuthContext';
import { useNavigation } from '@react-navigation/native';

const leaveTypeOptions = [
  { label: 'Annual', value: 'Annual' },
  { label: 'Sick', value: 'Sick' },
  { label: 'Casual', value: 'Casual' },
];

const durationOptions = [
  { label: 'All Day', value: 'All Day' },
  { label: 'Morning Half', value: 'Morning Half' },
  { label: 'Afternoon Half', value: 'Afternoon Half' },
];

// Dummy profile data for teachers and clerks
const dummyProfiles = {
  'teacher1': {
    user_id: 1,
    name: 'John Smith',
    role: 'Teacher',
    profileImage: null,
    branch_id: 1,
    organization_id: 1,
    username: 'teacher1'
  },
  'teacher2': {
    user_id: 2,
    name: 'Sarah Johnson',
    role: 'Teacher',
    profileImage: null,
    branch_id: 1,
    organization_id: 1,
    username: 'teacher2'
  },
  'clerk1': {
    user_id: 3,
    name: 'Michael Brown',
    role: 'Clerk',
    profileImage: null,
    branch_id: 1,
    organization_id: 1,
    username: 'clerk1'
  }
};

// Dummy approvers data
const dummyApprovers = [
  { id: 101, name: 'Dr. Robert Wilson', role: 'Principal', profileImage: null },
  { id: 102, name: 'Ms. Elizabeth Taylor', role: 'Vice Principal', profileImage: null },
  { id: 103, name: 'Mr. David Miller', role: 'HR Manager', profileImage: null },
];

const LeaveForm = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const { user } = useContext(AuthContext);
  const [profileData, setProfileData] = useState(null);

  const [leaveType, setLeaveType] = useState(null);
  const [duration, setDuration] = useState(null);
  const [message, setMessage] = useState('');
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [approver, setApprover] = useState(null);
  const [loading, setLoading] = useState(false);
  const [approvers, setApprovers] = useState([]);

  // Fetch profile from dummy data based on user
  useEffect(() => {
    const fetchProfile = () => {
      try {
        // Get profile from dummy data based on username from AuthContext
        const profile = dummyProfiles[user?.username];
        if (profile) {
          setProfileData(profile);
          console.log('Profile loaded:', profile);
        } else {
          // Fallback to first teacher if username not found
          setProfileData(dummyProfiles.teacher1);
        }
      } catch (err) {
        console.log('Profile fetch error:', err);
      }
    };

    if (user?.username) {
      fetchProfile();
    }
  }, [user]);

  // Fetch approvers from dummy data
  useEffect(() => {
    const fetchApprovers = () => {
      try {
        setApprovers(dummyApprovers);
        // Auto-select first approver
        if (dummyApprovers.length > 0) {
          setApprover(dummyApprovers[0]);
        }
      } catch (err) {
        console.log('Approvers fetch error:', err);
        Alert.alert('Error', 'Failed to load approvers');
      }
    };

    fetchApprovers();
  }, []);

  const showDatePicker = (type) => {
    DateTimePickerAndroid.open({
      value: type === 'start' ? startDate : endDate,
      onChange: (event, date) => {
        if (date) type === 'start' ? setStartDate(date) : setEndDate(date);
      },
      mode: 'date',
      is24Hour: true,
      accentColor: '#bfcc25',
    });
  };

  const calcTotalDays = () => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);
    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return diff + 1;
  };

  const handleSubmit = async () => {
    console.log('profileData:', profileData);

    if (!profileData) {
      Alert.alert('Please wait', 'Loading your profile data...');
      return;
    }

    const formatDate = (date) => {
      return date.toISOString().split('T')[0]; // YYYY-MM-DD
    };

    if (!leaveType || !duration || !message) {
      return Alert.alert('Validation', 'Please fill all required fields');
    }

    if (!approver?.id) {
      return Alert.alert('Error', 'Please select an approver');
    }

    try {
      setLoading(true);

      const payload = {
        user_id: profileData.user_id,
        approver_id: approver.id,
        organization_id: profileData.organization_id,
        branch_id: profileData.branch_id,
        school_id: profileData.branch_id,
        leave_type: leaveType,
        duration,
        start_date: formatDate(startDate),
        end_date: formatDate(endDate),
        total_days: calcTotalDays(),
        reason: message,
      };

      console.log('Leave Request Payload:', payload);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      Alert.alert('Success', 'Leave request submitted successfully!');

      navigation.goBack();

      // Reset form
      setLeaveType(null);
      setDuration(null);
      setMessage('');
      setStartDate(new Date());
      setEndDate(new Date());
      setApprover(dummyApprovers[0]);

    } catch (err) {
      console.log('Leave submit error:', err);
      Alert.alert('Error', 'Failed to submit leave request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: 'white' }]}>

      {/* Approver Selection */}
      {approvers.length > 0 && (
        <>
          <Text style={styles.label}>Ask approval from</Text>
          <Dropdown
            style={styles.dropdown}
            placeholderStyle={styles.dropdownPlaceholder}
            selectedTextStyle={styles.dropdownSelectedText}
            containerStyle={styles.dropdownContainer}
            itemTextStyle={styles.dropdownItemText}
            activeColor="#e7f1f2ff"
            data={approvers}
            labelField="name"
            valueField="id"
            placeholder="Select approver"
            value={approver?.id}
            onChange={item => setApprover(item)}
            renderItem={item => (
              <View style={styles.approverItem}>
                <Image
                  source={{
                    uri: item.profileImage 
                      ? `http://192.168.100.72:5000/uploads/${item.profileImage}`
                      : 'https://static.vecteezy.com/system/resources/thumbnails/069/689/221/small/a-man-with-glasses-sitting-at-a-desk-in-an-office-free-photo.jpeg'
                  }}
                  style={styles.approverAvatar}
                />
                <View style={styles.approverItemText}>
                  <Text style={styles.approverItemName}>{item.name}</Text>
                  <Text style={styles.approverItemRole}>{item.role}</Text>
                </View>
              </View>
            )}
          />
        </>
      )}

      {/* Leave Type */}
      <Text style={styles.label}>Leave Type</Text>
      <Dropdown
        style={styles.dropdown}
        placeholderStyle={styles.dropdownPlaceholder}
        selectedTextStyle={styles.dropdownSelectedText}
        containerStyle={styles.dropdownContainer}
        itemTextStyle={styles.dropdownItemText}
        activeColor="#e7f1f2ff"
        data={leaveTypeOptions}
        labelField="label"
        valueField="value"
        placeholder="Select leave type"
        value={leaveType}
        onChange={item => setLeaveType(item.value)}
      />

      {/* Duration */}
      <Text style={styles.label}>Duration</Text>
      <Dropdown
        style={styles.dropdown}
        placeholderStyle={styles.dropdownPlaceholder}
        selectedTextStyle={styles.dropdownSelectedText}
        containerStyle={styles.dropdownContainer}
        itemTextStyle={styles.dropdownItemText}
        activeColor="#e7f1f2ff"
        data={durationOptions}
        labelField="label"
        valueField="value"
        placeholder="Select duration"
        value={duration}
        onChange={item => setDuration(item.value)}
      />

      {/* Dates */}
      <View style={styles.dateRow}>
        <View style={styles.dateColumn}>
          <Text style={styles.smallLabel}>Start Date</Text>
          <Button
            mode="outlined"
            icon="calendar"
            onPress={() => showDatePicker('start')}
            contentStyle={styles.dateButtonContent}
            labelStyle={{ color: 'black' }}
            style={styles.dateButton}
          >
            {startDate.toDateString()}
          </Button>
        </View>

        <View style={[styles.dateColumn, { marginLeft: wp('3%') }]}>
          <Text style={styles.smallLabel}>End Date</Text>
          <Button
            mode="outlined"
            icon="calendar"
            onPress={() => showDatePicker('end')}
            contentStyle={styles.dateButtonContent}
            labelStyle={{ color: 'black' }}
            style={styles.dateButton}
          >
            {endDate.toDateString()}
          </Button>
        </View>
      </View>

      {/* Total Days Display */}
      {startDate && endDate && (
        <Text style={styles.totalDays}>
          Total Days: {calcTotalDays()} {calcTotalDays() === 1 ? 'day' : 'days'}
        </Text>
      )}

      {/* Message */}
      <Text style={styles.label}>Reason</Text>
      <TextInput
        mode="outlined"
        outlineColor="#bfcc25"
        activeOutlineColor="#bfcc25"
        multiline
        placeholder="Type your reason..."
        value={message}
        onChangeText={setMessage}
        style={styles.textArea}
      />

      {/* Submit */}
      <Button
        mode="contained"
        onPress={handleSubmit}
        loading={loading}
        disabled={loading}
        style={styles.submitButton}
        labelStyle={{ color: 'white', fontSize: wp('4%') }}
      >
        {loading ? 'Submitting...' : 'Send Request'}
      </Button>

    </View>
  );
};

export default LeaveForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp('4%'),
    paddingTop: hp('1%'),
    paddingBottom: hp('3%'),
  },

  /* Labels */
  label: {
    marginTop: hp('1%'),
    marginBottom: hp('1.2%'),
    color: '#548c91ff',
    fontSize: wp('4%'),
    fontWeight: '600',
  },
  smallLabel: {
    marginBottom: hp('0.4%'),
    fontSize: wp('3.5%'),
    fontWeight: '500',
    color: '#548c91ff',
  },

  /* Total Days */
  totalDays: {
    marginTop: hp('1%'),
    fontSize: wp('3.8%'),
    color: '#bfcc25',
    fontWeight: '600',
    textAlign: 'right',
  },

  /* Approver item in dropdown */
  approverItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp('1%'),
    paddingHorizontal: wp('3%'),
  },
  approverAvatar: {
    width: wp('8%'),
    height: wp('8%'),
    borderRadius: wp('4%'),
    marginRight: wp('3%'),
  },
  approverItemText: {
    flex: 1,
  },
  approverItemName: {
    fontSize: wp('3.8%'),
    fontWeight: '600',
    color: '#333',
  },
  approverItemRole: {
    fontSize: wp('3.2%'),
    color: '#666',
    marginTop: hp('0.2%'),
  },

  /* Approver card */
  approverCard: {
    borderRadius: wp('1.5%'),
    backgroundColor: '#e7f1f2ff',
    elevation: 'none',
    paddingVertical: hp('0.6%'),
    paddingHorizontal: wp('3%'),
    height: hp('10%'),
    justifyContent: 'center',
    marginBottom: hp('1.2%'),
  },
  approverInner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: wp('11%'),
    height: wp('11%'),
    borderRadius: wp('11%') / 2,
  },
  approverTextWrap: {
    marginLeft: wp('3%'),
    justifyContent: 'center',
  },
  approverName: {
    fontSize: wp('4%'),
    fontWeight: '700',
  },
  approverRole: {
    fontSize: wp('3.3%'),
    color: '#666',
    marginTop: hp('0.2%'),
  },

  /* Chips */
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: hp('0.8%'),
  },
  chip: {
    paddingVertical: hp('0.9%'),
    paddingHorizontal: wp('3.5%'),
    borderRadius: wp('5%'),
    marginRight: wp('3%'),
    marginBottom: hp('1%'),
    elevation: 0,
    borderWidth: 1,
  },
  chipText: {
    fontSize: wp('3.5%'),
    fontWeight: '600',
    fontSize: hp('1.6%')
  },

  /* Dates */
  dateRow: {
    flexDirection: 'row',
    marginTop: hp('1.2%'),
  },
  dateColumn: {
    flex: 1,
  },
  dateButton: {
    borderRadius: wp('1%'),
    justifyContent: 'flex-start',
    backgroundColor: 'white',
    borderColor: 'lightgray',
    borderWidth: 1,
  },
  dateButtonContent: {
    paddingVertical: hp('1%'),
    justifyContent: 'flex-start',
    color: '#bfcc25',
  },

  /* Message */
  textArea: {
    marginTop: hp('0.8%'),
    fontSize: hp('1.8%'),
    height: hp('18%'),
    borderRadius: wp('2%'),
    backgroundColor: 'white',
  },

  /* Submit */
  submitButton: {
    marginTop: hp('2%'),
    borderRadius: wp('1%'),
    paddingVertical: hp('1%'),
    backgroundColor: '#bfcc25'
  },

  /* Dropdown */
  dropdown: {
    height: hp('7%'),
    borderColor: 'lightgray',
    borderWidth: 1,
    borderRadius: wp('1%'),
    paddingHorizontal: wp('3%'),
    backgroundColor: '#ffffff',
    justifyContent: 'center',
  },

  dropdownPlaceholder: {
    fontSize: wp('3.7%'),
    color: '#999',
  },

  dropdownSelectedText: {
    fontSize: wp('3.9%'),
    fontWeight: '600',
    color: '#333',
  },

  dropdownContainer: {
    borderRadius: wp('2%'),
    marginTop: hp('0.5%'),
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },

  dropdownItemText: {
    fontSize: wp('3.8%'),
    paddingVertical: hp('1%'),
  },
});