// import React, { useState } from 'react';
// import { StyleSheet, View, TouchableOpacity, ScrollView, Platform } from 'react-native';
// import { Text, Button, TextInput, RadioButton } from 'react-native-paper';
// import { Ionicons } from '@expo/vector-icons';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
// import { useNavigation } from '@react-navigation/native';

// const Feespaymentoption = () => {
//   const [paymentMode, setPaymentMode] = useState('cash');
//   const [paidBy, setPaidBy] = useState('');
//   const [paymentMonth, setPaymentMonth] = useState('');
//   const [selectedPayer, setSelectedPayer] = useState('');
//   const [showOtherInput, setShowOtherInput] = useState(false);
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [date, setDate] = useState(new Date());
//   const navigation = useNavigation();

//   const amount = 3800;
//   const payer = 'Student Name';

//   const onPayerChange = (value) => {
//     setSelectedPayer(value);
//     if (value === 'Other') {
//       setShowOtherInput(true);
//       setPaidBy('');
//     } else {
//       setShowOtherInput(false);
//       setPaidBy(value);
//     }
//   };

//   const onChangeDate = (event, selectedDate) => {
//     setShowDatePicker(Platform.OS === 'ios');
//     if (selectedDate) {
//       const formattedDate = selectedDate.toLocaleDateString('en-GB', {
//         day: '2-digit',
//         month: 'long',
//         year: 'numeric',
//       });
//       setPaymentMonth(formattedDate);
//       setDate(selectedDate);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
//         <View style={styles.amountContainer}>
//           <Text style={styles.label}>Collecting Amount</Text>
//           <Text style={styles.amount}>{amount} MMK</Text>
//           <Text style={styles.payer}>form {payer}</Text>
//         </View>

//         <Text style={styles.sectionTitle}>Select Payment Method</Text>
//         <View style={styles.paymentModes}>
//           <TouchableOpacity
//             style={[styles.modeButton, paymentMode === 'cash' && styles.selectedModeOutline]}
//             onPress={() => setPaymentMode('cash')}
//           >
//             <Ionicons
//               name={paymentMode === 'cash' ? "cash" : "cash-outline"}
//               size={wp('5.5%')}
//               color={paymentMode === 'cash' ? '#bfcc25' : '#555'}
//             />
//             <Text style={[styles.modeText, paymentMode === 'cash' && styles.selectedText]}>Cash</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={[styles.modeButton, paymentMode === 'online' && styles.selectedModeOutline]}
//             onPress={() => setPaymentMode('online')}
//           >
//             <Ionicons
//               name={paymentMode === 'online' ? "qr-code" : "qr-code-outline"}
//               size={wp('5.5%')}
//               color={paymentMode === 'online' ? '#bfcc25' : '#555'}
//             />
//             <Text style={[styles.modeText, paymentMode === 'online' && styles.selectedText]}>Payment App</Text>
//           </TouchableOpacity>
//         </View>

//         {paymentMode === 'cash' && (
//           <View style={styles.cashForm}>
//             <Text style={styles.formLabel}>Paid By</Text>
//             <RadioButton.Group onValueChange={onPayerChange} value={selectedPayer}>
//               <View style={styles.radioRow}>
//                 <RadioButton value="Mother" color='#bfcc25' />
//                 <Text style={styles.radioText}>Mother</Text>
//                 <RadioButton value="Father"  color='#bfcc25' />
//                 <Text style={styles.radioText}>Father</Text>
//                 <RadioButton value="Other"  color='#bfcc25' />
//                 <Text style={styles.radioText}>Other</Text>
//               </View>
//             </RadioButton.Group>

//             {showOtherInput && (
//               <TextInput
//                 label="Enter Name"
//                 mode="outlined"
//                 value={paidBy}
//                 onChangeText={setPaidBy}
//                 style={styles.input}
//                 outlineColor="#ccc"
//                 activeOutlineColor="#bfcc25"
//               />
//             )}

//             <TextInput
//                 label="Relationship with student"
//                 mode="outlined"
//                 value={paidBy}
//                 onChangeText={setPaidBy}
//                 style={styles.input}
//                 outlineColor="#ccc"
//                 activeOutlineColor="#bfcc25"
//               />

//             <Text style={[styles.formLabel, { marginTop: hp('2%') }]}>Payment Date</Text>
//             <Button
//               mode="outlined"
//               onPress={() => setShowDatePicker(true)}
//               style={styles.dateButton}
//               labelStyle={{ color: 'black' }}
//             >
//               {paymentMonth || 'Select Date'}
//             </Button>

//             {showDatePicker && (
//               <DateTimePicker
//                 value={date}
//                 mode="date"
//                 display="spinner"
//                 onChange={onChangeDate}
//               />
//             )}

             

//           </View>

          
//         )}
//       </ScrollView>

//       <View style={styles.buttonWrapper}>
//         <Button
//           mode="contained"
//           style={styles.confirmButton}
//           labelStyle={styles.confirmLabel}
//           onPress={() => navigation.navigate('Cashpayment')}
//         >
//           Confirm & Collect
//         </Button>
//       </View>
//     </View>
//   );
// };

// export default Feespaymentoption;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'white',
//     paddingHorizontal: wp('4%'),
//     paddingTop: hp('2%'),
//   },
//   scrollContent: {
//     paddingBottom: hp('20%'),
//   },
//   amountContainer: {
//     alignItems: 'center',
//     marginBottom: hp('3%'),
//   },
//   label: {
//     fontSize: wp('4%'),
//     color: '#555',
//     marginBottom: hp('0.5%'),
//   },
//   amount: {
//     fontSize: wp('7.5%'),
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   payer: {
//     fontSize: wp('3.5%'),
//     color: 'black',
//     marginTop: hp('0.3%'),
//   },
//   sectionTitle: {
//     fontSize: hp('2%'),
//     fontWeight: '700',
//     marginBottom: hp('1.5%'),
//     color: '#333',
//   },
//   paymentModes: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: hp('2.5%'),
//   },
//   modeButton: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: hp('2%'),
//     marginHorizontal: wp('0.5%'),
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: wp('1.2%'),
//     backgroundColor: 'white',
//   },
//   selectedModeOutline: {
//     borderColor: '#bfcc25',
//   },
//   modeText: {
//     marginLeft: wp('1%'),
//     fontSize: wp('3.8%'),
//     color: '#555',
//   },
//   selectedText: {
//     color: '#bfcc25',
//     fontWeight: '600',
//   },
//   cashForm: {
//     marginTop: hp('2%'),
//   },
//   formLabel: {
//     fontSize: hp('1.8%'),
//     marginBottom: hp('1%'),
//     color: '#333',
//     fontWeight: '700',
//   },
//   radioRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'flex-start',
//   },
//   radioText: {
//     marginRight: wp('5%'),
//     fontSize: wp('3.8%'),
//     color: '#555',
//   },
//   input: {
//     marginTop: hp('2%'),
//     marginBottom: hp('1%'),
//     backgroundColor: 'white',
//   },
//   dateButton: {
//     justifyContent: 'flex-start',
//     paddingVertical: hp('1%'),
//     paddingHorizontal: wp('2%'),
//     borderColor: '#ccc',
//     borderWidth: 1,
//     borderRadius: wp('1.5%'),
//   },
//   buttonWrapper: {
//     position: 'absolute',
//     bottom: hp('4%'),
//     left: wp('4%'),
//     right: wp('4%'),
//   },
//   confirmButton: {
//     backgroundColor: '#bfcc25',
//     borderRadius: wp('1%'),
//     paddingVertical: hp('1%'),
//     width: '100%',
//   },
//   confirmLabel: {
//     fontSize: hp('1.8%'),
//     fontWeight: 'bold',
//     color: 'white',
//   },
// });




// import React, { useState } from 'react';
// import { StyleSheet, View, TouchableOpacity, ScrollView, Platform, Image } from 'react-native';
// import { Text, Button, TextInput, RadioButton } from 'react-native-paper';
// import { Ionicons } from '@expo/vector-icons';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
// import { useNavigation } from '@react-navigation/native';
// import * as ImagePicker from 'expo-image-picker';

// const Feespaymentoption = () => {
//   const [paymentMode, setPaymentMode] = useState('cash');
//   const [paidByName, setPaidByName] = useState('');
//   const [relationship, setRelationship] = useState('');
//   const [paymentMonth, setPaymentMonth] = useState('');
//   const [selectedPayer, setSelectedPayer] = useState('');
//   const [showOtherInput, setShowOtherInput] = useState(false);
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [date, setDate] = useState(new Date());
//   const [screenshot, setScreenshot] = useState(null);
//   const [selectedApp, setSelectedApp] = useState('');
//   const navigation = useNavigation();

//   const amount = 3800;
//   const payer = 'Student Name';

//   // Payment apps data with icons and names
//   const paymentApps = [
//     { id: 1, name: 'KBZ Pay', icon: 'logo-usd', color: '#ff3b30' },
//     { id: 2, name: 'Wave Money', icon: 'water', color: '#00a1e4' },
//     { id: 3, name: 'CB Pay', icon: 'card', color: '#0047ab' },
//     { id: 4, name: 'AYA Pay', icon: 'leaf', color: '#4caf50' },
//     { id: 5, name: 'UAB Pay', icon: 'business', color: '#ff9800' },
//     { id: 6, name: 'OK Dollar', icon: 'checkmark-circle', color: '#9c27b0' },
//   ];

//   const onPayerChange = (value) => {
//     setSelectedPayer(value);
//     if (value === 'Other') {
//       setShowOtherInput(true);
//       setPaidByName('');
//     } else {
//       setShowOtherInput(false);
//       setPaidByName(value);
//     }
//   };

//   const onChangeDate = (event, selectedDate) => {
//     setShowDatePicker(Platform.OS === 'ios');
//     if (selectedDate) {
//       const formattedDate = selectedDate.toLocaleDateString('en-GB', {
//         day: '2-digit',
//         month: 'long',
//         year: 'numeric',
//       });
//       setPaymentMonth(formattedDate);
//       setDate(selectedDate);
//     }
//   };

//   const pickImage = async () => {
//     const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
//     if (status !== 'granted') {
//       alert('Sorry, we need camera roll permissions to upload screenshot!');
//       return;
//     }

//     const result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       allowsEditing: true,
//       quality: 1,
//     });

//     if (!result.canceled) {
//       setScreenshot(result.assets[0].uri);
//     }
//   };

//   const renderPaymentApps = () => (
//     <View style={styles.appsContainer}>
//       <Text style={styles.formLabel}>Select Payment App</Text>
//       <View style={styles.appsGrid}>
//         {paymentApps.map((app) => (
//           <TouchableOpacity
//             key={app.id}
//             style={[
//               styles.appCard,
//               selectedApp === app.name && styles.selectedAppCard,
//             ]}
//             onPress={() => setSelectedApp(app.name)}
//           >
//             <View style={[styles.appIconContainer, { backgroundColor: app.color + '15' }]}>
//               <Ionicons name={app.icon} size={wp('4.5%')} color={app.color} />
//             </View>
//             <Text style={styles.appName}>{app.name}</Text>
//           </TouchableOpacity>
//         ))}
//       </View>
//     </View>
//   );

//   const renderPaidBySection = () => (
//     <View style={styles.paidBySection}>
//       <Text style={styles.formLabel}>Paid By</Text>
//       <RadioButton.Group onValueChange={onPayerChange} value={selectedPayer}>
//         <View style={styles.radioRow}>
//           <RadioButton value="Mother" color='#bfcc25' />
//           <Text style={styles.radioText}>Mother</Text>
//           <RadioButton value="Father" color='#bfcc25' />
//           <Text style={styles.radioText}>Father</Text>
//           <RadioButton value="Other" color='#bfcc25' />
//           <Text style={styles.radioText}>Other</Text>
//         </View>
//       </RadioButton.Group>

//       {showOtherInput && (
//         <>
//         <TextInput
//           label="Enter Name"
//           mode="outlined"
//           value={paidByName}
//           onChangeText={setPaidByName}
//           style={styles.input}
//           outlineColor="#e0e0e0"
//           activeOutlineColor="#bfcc25"
//           theme={{ colors: { background: 'white' } }}
//         />
     

//       <TextInput
//         label="Relationship with student"
//         mode="outlined"
//         value={relationship}
//         onChangeText={setRelationship}
//         style={styles.input}
//         outlineColor="#e0e0e0"
//         activeOutlineColor="#bfcc25"
//         theme={{ colors: { background: 'white' } }}
//         placeholder="e.g., Parent, Guardian, Sibling"
//       />
//       </>
//        )}
//     </View>
//   );

//   const renderDateSection = () => (
//     <View style={styles.dateSection}>
//       <Text style={[styles.formLabel, { marginTop: hp('1%') }]}>Payment Date</Text>
//       <TouchableOpacity
//         onPress={() => setShowDatePicker(true)}
//         style={styles.dateSelector}
//       >
//         <Text style={[styles.dateText, !paymentMonth && styles.placeholderText]}>
//           {paymentMonth || 'Select Date'}
//         </Text>
//         <Ionicons name="calendar-outline" size={wp('5%')} color="#bfcc25" />
//       </TouchableOpacity>

//       {showDatePicker && (
//         <DateTimePicker
//           value={date}
//           mode="date"
//           display={Platform.OS === 'ios' ? 'spinner' : 'default'}
//           onChange={onChangeDate}
//         />
//       )}
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       <ScrollView 
//         contentContainerStyle={styles.scrollContent} 
//         showsVerticalScrollIndicator={false}
//       >
//         <View style={styles.amountContainer}>
//           <Text style={styles.label}>Collecting Amount</Text>
//           <Text style={styles.amount}>{amount} MMK</Text>
//           <Text style={styles.payer}>from {payer}</Text>
//         </View>

//         <Text style={styles.sectionTitle}>Select Payment Method</Text>
//         <View style={styles.paymentModes}>
//           <TouchableOpacity
//             style={[styles.modeButton, paymentMode === 'cash' && styles.selectedModeOutline]}
//             onPress={() => setPaymentMode('cash')}
//           >
//             <Ionicons
//               name={paymentMode === 'cash' ? "cash" : "cash-outline"}
//               size={wp('5.5%')}
//               color={paymentMode === 'cash' ? '#bfcc25' : '#999'}
//             />
//             <Text style={[styles.modeText, paymentMode === 'cash' && styles.selectedText]}>Cash</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={[styles.modeButton, paymentMode === 'online' && styles.selectedModeOutline]}
//             onPress={() => setPaymentMode('online')}
//           >
//             <Ionicons
//               name={paymentMode === 'online' ? "phone-portrait" : "phone-portrait-outline"}
//               size={wp('5.5%')}
//               color={paymentMode === 'online' ? '#bfcc25' : '#999'}
//             />
//             <Text style={[styles.modeText, paymentMode === 'online' && styles.selectedText]}>Payment App</Text>
//           </TouchableOpacity>
//         </View>

//         {paymentMode === 'cash' && (
//           <View style={styles.cashForm}>
//             {renderPaidBySection()}
//             {renderDateSection()}
//           </View>
//         )}

//         {paymentMode === 'online' && (
//           <View style={styles.onlineForm}>
//             {renderPaymentApps()}
//             {renderPaidBySection()}
//             {renderDateSection()}

//             <Text style={[styles.formLabel, { marginTop: hp('1%') }]}>Payment Screenshot</Text>
//             <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
//               <Ionicons name="cloud-upload-outline" size={wp('6%')} color="#bfcc25" />
//               <Text style={styles.uploadText}>Upload Screenshot</Text>
//             </TouchableOpacity>

//             {screenshot && (
//               <View style={styles.screenshotPreview}>
//                 <Image source={{ uri: screenshot }} style={styles.previewImage} />
//                 <TouchableOpacity 
//                   style={styles.removeImage}
//                   onPress={() => setScreenshot(null)}
//                 >
//                   <Ionicons name="close-circle" size={wp('5%')} color="#ff3b30" />
//                 </TouchableOpacity>
//               </View>
//             )}
//           </View>
//         )}

//         {/* Confirm Button inside ScrollView */}
//         <View style={styles.confirmButtonContainer}>
//           <Button
//             mode="contained"
//             style={styles.confirmButton}
//             labelStyle={styles.confirmLabel}
//             onPress={() => navigation.navigate('Cashpayment')}
//           >
//             Confirm & Collect
//           </Button>
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default Feespaymentoption;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'white',
//   },
//   scrollContent: {
//     paddingHorizontal: wp('4%'),
//     paddingTop: hp('1.5%'),
//     paddingBottom: hp('10%'),
//   },
//   amountContainer: {
//     alignItems: 'center',
//     marginBottom: hp('3%'),
//   },
//   label: {
//     fontSize: wp('4%'),
//     color: '#666',
//     marginBottom: hp('0.5%'),
//   },
//   amount: {
//     fontSize: wp('7.5%'),
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   payer: {
//     fontSize: wp('3.5%'),
//     color: '#666',
//     marginTop: hp('0.3%'),
//   },
//   sectionTitle: {
//     fontSize: hp('2%'),
//     fontWeight: '600',
//     marginBottom: hp('1.5%'),
//     color: '#333',
//   },
//   paymentModes: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: hp('2.5%'),
//   },
//   modeButton: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: hp('1.8%'),
//     marginHorizontal: wp('0.5%'),
//     borderWidth: 1,
//     borderColor: '#e0e0e0',
//     borderRadius: wp('1.2%'),
//     backgroundColor: 'white',
//   },
//   selectedModeOutline: {
//     borderColor: '#bfcc25',
//     borderWidth: 1.5,
//   },
//   modeText: {
//     marginLeft: wp('1%'),
//     fontSize: wp('3.8%'),
//     color: '#666',
//   },
//   selectedText: {
//     color: '#bfcc25',
//     fontWeight: '600',
//   },
//   cashForm: {
//     marginTop: hp('1%'),
//   },
//   onlineForm: {
//     marginTop: hp('1%'),
//   },
//   formLabel: {
//     fontSize: hp('1.8%'),
//     marginBottom: hp('1%'),
//     marginTop: hp('1%'),
//     color: '#333',
//     fontWeight: '900',
//   },
//   radioRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'flex-start',
//     flexWrap: 'wrap',
//     marginBottom: hp('0.5%'),
//   },
//   radioText: {
//     marginRight: wp('5%'),
//     fontSize: wp('3.8%'),
//     color: '#555',
//   },
//   input: {
//     marginTop: hp('2%'),
//     backgroundColor: 'white',
//     fontSize: wp('3.8%'),
//   },
//   paidBySection: {
//     marginBottom: hp('1%'),
//   },
//   dateSection: {
//     marginTop: hp('1%'),
//   },
//   dateSelector: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: hp('2%'),
//     paddingHorizontal: wp('3%'),
//     borderWidth: 1,
//     borderColor: '#e0e0e0',
//     borderRadius: wp('0.6%'),
//     backgroundColor: 'white',
//   },
//   dateText: {
//     fontSize: wp('3.8%'),
//     color: '#333',
//   },
//   placeholderText: {
//     color: '#999',
//   },
//   appsContainer: {
//     marginBottom: hp('2%'),
//   },
//   appsGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     marginTop: hp('0.5%'),
//   },
//   appCard: {
//     width: '15%',
//     aspectRatio: 0.9,
//     backgroundColor: 'white',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: hp('1%'),
//     borderWidth: 1,
//     borderColor: '#f0f0f0',
//   },
//   selectedAppCard: {
//     borderColor: '#bfcc25',
//     backgroundColor: '#faf9e6',
//   },
//   appIconContainer: {
//     width: wp('7%'),
//     height: wp('7%'),
//     borderRadius: wp('1%'),
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: hp('0.3%'),
//   },
//   appName: {
//     fontSize: wp('2.2%'),
//     color: '#333',
//     fontWeight: '500',
//     textAlign: 'center',
//   },
//   uploadButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 1,
//     borderColor: '#bfcc25',
//     borderStyle: 'dashed',
//     borderRadius: wp('0.5%'),
//     padding: hp('1.5%'),
//     backgroundColor: 'white',
//     marginTop: hp('0.5%'),
//     gap: wp('2%'),
//   },
//   uploadText: {
//     fontSize: wp('3.8%'),
//     color: '#bfcc25',
//     fontWeight: '500',
//   },
//   screenshotPreview: {
//     marginTop: hp('1.5%'),
//     alignItems: 'center',
//     position: 'relative',
//   },
//   previewImage: {
//     width: '100%',
//     height: hp('15%'),
//     borderRadius: wp('1.5%'),
//     borderWidth: 1,
//     borderColor: '#e0e0e0',
//   },
//   removeImage: {
//     position: 'absolute',
//     top: hp('0.5%'),
//     right: wp('1%'),
//     backgroundColor: 'white',
//     borderRadius: wp('3%'),
//   },
//   confirmButtonContainer: {
//     marginTop: hp('4%'),
//     width: '100%',
//   },
//   confirmButton: {
//     backgroundColor: '#bfcc25',
//     borderRadius: wp('1%'),
//     paddingVertical: hp('0.8%'),
//   },
//   confirmLabel: {
//     fontSize: hp('1.8%'),
//     fontWeight: '600',
//     color: 'white',
//   },
// });



import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView, Platform, Image } from 'react-native';
import { Text, Button, TextInput, RadioButton } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';

const Feespaymentoption = () => {
  const [paymentMode, setPaymentMode] = useState('cash');
  const [paidByName, setPaidByName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [paymentMonth, setPaymentMonth] = useState('');
  const [selectedPayer, setSelectedPayer] = useState('');
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [date, setDate] = useState(new Date());
  const [screenshot, setScreenshot] = useState(null);
  const [selectedApp, setSelectedApp] = useState('');
  const navigation = useNavigation();

  const amount = 3800;
  const payer = 'Student Name';

  // Payment apps data with images (you'll need to add these images to your assets folder)
 const paymentApps = [
  { id: 1, name: 'KBZ Pay', image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy4oga2K56gR5IxfvxrkPoU72D0Ck2uuXZkg&s' }, color: '#ff3b30' },
  { id: 2, name: 'Wave Pay', image: { uri: 'https://play-lh.googleusercontent.com/rPq4GMCZy12WhwTlanEu7RzxihYCgYevQHVHLNha1VcY5SU1uLKHMd060b4VEV1r-OQ' }, color: '#00a1e4' },
  { id: 3, name: 'CB Pay', image: { uri: 'https://play-lh.googleusercontent.com/ErPz7wvjl-tmKkfsTDtxz4XepVocji0Mo0k9Somq7ydxA7y49JHU9EnGMUGDUY9Nveq-' }, color: '#0047ab' },
  { id: 4, name: 'AYA Pay', image: { uri: 'https://play-lh.googleusercontent.com/Lgulng3ncFuuFVYTmT-JQxuZ_IQ9-iPCojY5lM6c3wK9uvSx_ZRqLGcq8dTQcez1HDvQiSvfmJHZN1EHg1oWfLk' }, color: '#4caf50' },
  { id: 5, name: 'UAB Pay', image: { uri: 'https://play-lh.googleusercontent.com/j1ZiQVB8jFi2sZslkh1vN419gvRIN5VGif6749zljhWldRjmC7_dOF_y1jcuq3rwnQ' }, color: '#ff9800' },
];

  const onPayerChange = (value) => {
    setSelectedPayer(value);
    if (value === 'Other') {
      setShowOtherInput(true);
      setPaidByName('');
    } else {
      setShowOtherInput(false);
      setPaidByName(value);
    }
  };

  const onChangeDate = (event, selectedDate) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      const formattedDate = selectedDate.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      });
      setPaymentMonth(formattedDate);
      setDate(selectedDate);
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to upload screenshot!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setScreenshot(result.assets[0].uri);
    }
  };

  // UPDATED: Nicer payment app cards with images
  const renderPaymentApps = () => (
    <View style={styles.appsContainer}>
      <Text style={styles.formLabel}>Select Payment App</Text>
      <View style={styles.appsGrid}>
        {paymentApps.map((app) => (
          <TouchableOpacity
            key={app.id}
            style={[
              styles.appCard,
              selectedApp === app.name && styles.selectedAppCard,
            ]}
            onPress={() => setSelectedApp(app.name)}
            activeOpacity={0.7}
          >
            <View style={styles.appImageContainer}>
             <Image source={app.image} style={styles.appImage} />
            </View>
            <Text style={[
              styles.appName,
              selectedApp === app.name && styles.selectedAppName
            ]}>{app.name}</Text>
            {selectedApp === app.name && (
              <View style={styles.checkBadge}>
                <Ionicons name="checkmark-circle" size={wp('3.5%')} color="#bfcc25" />
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderPaidBySection = () => (
    <View style={styles.paidBySection}>
      <Text style={styles.formLabel}>Paid By</Text>
      <RadioButton.Group onValueChange={onPayerChange} value={selectedPayer}>
        <View style={styles.radioRow}>
          <RadioButton value="Mother" color='#bfcc25' />
          <Text style={styles.radioText}>Mother</Text>
          <RadioButton value="Father" color='#bfcc25' />
          <Text style={styles.radioText}>Father</Text>
          <RadioButton value="Other" color='#bfcc25' />
          <Text style={styles.radioText}>Other</Text>
        </View>
      </RadioButton.Group>

      {showOtherInput && (
        <>
        <TextInput
          label="Enter Name"
          mode="outlined"
          value={paidByName}
          onChangeText={setPaidByName}
          style={styles.input}
          outlineColor="#e0e0e0"
          activeOutlineColor="#bfcc25"
          theme={{ colors: { background: 'white' } }}
        />
     

      <TextInput
        label="Relationship with student"
        mode="outlined"
        value={relationship}
        onChangeText={setRelationship}
        style={styles.input}
        outlineColor="#e0e0e0"
        activeOutlineColor="#bfcc25"
        theme={{ colors: { background: 'white' } }}
        placeholder="e.g., Parent, Guardian, Sibling"
      />
      </>
       )}
    </View>
  );

  const renderDateSection = () => (
    <View style={styles.dateSection}>
      <Text style={[styles.formLabel, { marginTop: hp('1%') }]}>Payment Date</Text>
      <TouchableOpacity
        onPress={() => setShowDatePicker(true)}
        style={styles.dateSelector}
      >
        <Text style={[styles.dateText, !paymentMonth && styles.placeholderText]}>
          {paymentMonth || 'Select Date'}
        </Text>
        <Ionicons name="calendar-outline" size={wp('5%')} color="#bfcc25" />
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onChangeDate}
        />
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.amountContainer}>
          <Text style={styles.label}>Collecting Amount</Text>
          <Text style={styles.amount}>{amount} MMK</Text>
          <Text style={styles.payer}>from {payer}</Text>
        </View>

        <Text style={styles.sectionTitle}>Select Payment Method</Text>
        <View style={styles.paymentModes}>
          <TouchableOpacity
            style={[styles.modeButton, paymentMode === 'cash' && styles.selectedModeOutline]}
            onPress={() => setPaymentMode('cash')}
          >
            <Ionicons
              name={paymentMode === 'cash' ? "cash" : "cash-outline"}
              size={wp('5.5%')}
              color={paymentMode === 'cash' ? '#bfcc25' : '#999'}
            />
            <Text style={[styles.modeText, paymentMode === 'cash' && styles.selectedText]}>Cash</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.modeButton, paymentMode === 'online' && styles.selectedModeOutline]}
            onPress={() => setPaymentMode('online')}
          >
            <Ionicons
              name={paymentMode === 'online' ? "phone-portrait" : "phone-portrait-outline"}
              size={wp('5.5%')}
              color={paymentMode === 'online' ? '#bfcc25' : '#999'}
            />
            <Text style={[styles.modeText, paymentMode === 'online' && styles.selectedText]}>Payment App</Text>
          </TouchableOpacity>
        </View>

        {paymentMode === 'cash' && (
          <View style={styles.cashForm}>
            {renderPaidBySection()}
            {renderDateSection()}
          </View>
        )}

        {paymentMode === 'online' && (
          <View style={styles.onlineForm}>
            {renderPaymentApps()}
            {renderPaidBySection()}
            {renderDateSection()}

            <Text style={[styles.formLabel, { marginTop: hp('1%') }]}>Payment Screenshot</Text>
            <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
              <Ionicons name="cloud-upload-outline" size={wp('6%')} color="#bfcc25" />
              <Text style={styles.uploadText}>Upload Screenshot</Text>
            </TouchableOpacity>

            {screenshot && (
              <View style={styles.screenshotPreview}>
                <Image source={{ uri: screenshot }} style={styles.previewImage} />
                <TouchableOpacity 
                  style={styles.removeImage}
                  onPress={() => setScreenshot(null)}
                >
                  <Ionicons name="close-circle" size={wp('5%')} color="#ff3b30" />
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}

        {/* Confirm Button inside ScrollView */}
        <View style={styles.confirmButtonContainer}>
          <Button
            mode="contained"
            style={styles.confirmButton}
            labelStyle={styles.confirmLabel}
            onPress={() => navigation.navigate('Cashpayment')}
          >
            Confirm & Collect
          </Button>
        </View>
      </ScrollView>
    </View>
  );
};

export default Feespaymentoption;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollContent: {
    paddingHorizontal: wp('4%'),
    paddingTop: hp('1.5%'),
    paddingBottom: hp('8%'),
  },
  amountContainer: {
    alignItems: 'center',
    marginBottom: hp('3%'),
  },
  label: {
    fontSize: wp('4%'),
    color: '#666',
    marginBottom: hp('0.5%'),
  },
  amount: {
    fontSize: wp('7.5%'),
    fontWeight: 'bold',
    color: '#000',
  },
  payer: {
    fontSize: wp('3.5%'),
    color: '#666',
    marginTop: hp('0.3%'),
  },
  sectionTitle: {
    fontSize: hp('2%'),
    fontWeight: '600',
    marginBottom: hp('1.5%'),
    color: '#333',
  },
  paymentModes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp('2.5%'),
  },
  modeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp('1.8%'),
    marginHorizontal: wp('0.5%'),
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: wp('1.2%'),
    backgroundColor: 'white',
  },
  selectedModeOutline: {
    borderColor: '#bfcc25',
    borderWidth: 1.5,
  },
  modeText: {
    marginLeft: wp('1%'),
    fontSize: wp('3.8%'),
    color: '#666',
  },
  selectedText: {
    color: '#bfcc25',
    fontWeight: '600',
  },
  cashForm: {
    marginTop: hp('1%'),
  },
  onlineForm: {
    marginTop: hp('1%'),
  },
  formLabel: {
    fontSize: hp('1.8%'),
    marginBottom: hp('1%'),
    marginTop: hp('1%'),
    color: '#333',
    fontWeight: '900',
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexWrap: 'wrap',
    marginBottom: hp('0.5%'),
  },
  radioText: {
    marginRight: wp('5%'),
    fontSize: wp('3.8%'),
    color: '#555',
  },
  input: {
    marginTop: hp('2%'),
    backgroundColor: 'white',
    fontSize: wp('3.8%'),
  },
  paidBySection: {
    marginBottom: hp('1%'),
  },
  dateSection: {
    marginTop: hp('1%'),
  },
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('3%'),
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: wp('0.6%'),
    backgroundColor: 'white',
  },
  dateText: {
    fontSize: wp('3.8%'),
    color: '#333',
  },
  placeholderText: {
    color: '#999',
  },
  // UPDATED: New styles for nicer app cards with images
  appsContainer: {
    marginBottom: hp('2%'),
  },
  appsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: hp('0.5%'),
  },
  appCard: {
    width: '18%',
    aspectRatio: 0.85,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp('1.2%'),
    borderRadius: wp('2%'),
    borderWidth: 1,
    borderColor: '#f0f0f0',
    paddingVertical: hp('0.6%'),
    position: 'relative',
  },
  selectedAppCard: {
    borderColor: '#bfcc25',
    borderWidth: 1.5,
    backgroundColor: '#faf9e6',
    shadowColor: '#bfcc25',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  appImageContainer: {
    width: wp('8%'),
    height: wp('8%'),
    borderRadius: wp('1.5%'),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp('0.4%'),
    overflow: 'hidden',
  },
  appImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'center',
  },
  appName: {
    fontSize: wp('2.1%'),
    color: '#666',
    fontWeight: '500',
    textAlign: 'center',
    includeFontPadding: false,
  },
  selectedAppName: {
    color: '#333',
    fontWeight: '600',
  },
  checkBadge: {
    position: 'absolute',
    top: -hp('0.2%'),
    right: -wp('0.5%'),
    backgroundColor: 'white',
    borderRadius: wp('2%'),
    padding: wp('0.1%'),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 2,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#bfcc25',
    borderStyle: 'dashed',
    borderRadius: wp('0.5%'),
    padding: hp('1.5%'),
    backgroundColor: 'white',
    marginTop: hp('0.5%'),
    gap: wp('2%'),
  },
  uploadText: {
    fontSize: wp('3.8%'),
    color: '#bfcc25',
    fontWeight: '500',
  },
  screenshotPreview: {
    marginTop: hp('1.5%'),
    alignItems: 'center',
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: hp('15%'),
    borderRadius: wp('1.5%'),
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  removeImage: {
    position: 'absolute',
    top: hp('0.5%'),
    right: wp('1%'),
    backgroundColor: 'white',
    borderRadius: wp('3%'),
  },
  confirmButtonContainer: {
    marginTop: hp('4%'),
    width: '100%',
  },
  confirmButton: {
    backgroundColor: '#bfcc25',
    borderRadius: wp('1%'),
    paddingVertical: hp('0.8%'),
  },
  confirmLabel: {
    fontSize: hp('1.8%'),
    fontWeight: '600',
    color: 'white',
  },
});