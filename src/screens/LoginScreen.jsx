// import React, { useState, useContext, useEffect, useRef } from 'react';
// import {
//   View,
//   StyleSheet,
//   Image,
//   Animated,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
// } from 'react-native';
// import { TextInput, Button, Text } from 'react-native-paper';
// import LottieView from 'lottie-react-native';
// import { AuthContext } from '../context/AuthContext';
// import { useNavigation } from '@react-navigation/native';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import * as LocalAuthentication from 'expo-local-authentication';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function LoginScreen() {
//   const {
//     login,
//     verify2FA,
//     biometricLogin,
//     pending2FA,
//   } = useContext(AuthContext);

//   const [canUseBiometric, setCanUseBiometric] = useState(false);
//   const [form, setForm] = useState({ username: '', password: '' });
//   const [code, setCode] = useState('');
//   const [error, setError] = useState('');
//   const [loginSuccess, setLoginSuccess] = useState(false);
//   const [showLogo, setShowLogo] = useState(true);
//   const navigation = useNavigation();

//   const fadeAnim = useRef(new Animated.Value(1)).current;
//   const scaleAnim = useRef(new Animated.Value(1)).current;
//   const successFade = useRef(new Animated.Value(0)).current;
//   const successScale = useRef(new Animated.Value(0.8)).current;

//   // useEffect(() => {
//   //   const timer = setTimeout(() => {
//   //     Animated.timing(fadeAnim, {
//   //       toValue: 0,
//   //       duration: 800,
//   //       useNativeDriver: true,
//   //     }).start(() => setShowLogo(false));
//   //   }, 2000);

//   //   const checkBiometric = async () => {
//   //     const hasHardware = await LocalAuthentication.hasHardwareAsync();
//   //     const isEnrolled = await LocalAuthentication.isEnrolledAsync();
//   //     const storedUsername = await AsyncStorage.getItem('username');
//   //     const storedPassword = await AsyncStorage.getItem('password');

//   //     setCanUseBiometric(hasHardware && isEnrolled && storedUsername && storedPassword);
//   //   };

//   //   checkBiometric();

//   //   return () => clearTimeout(timer);
//   // }, []);


//   useEffect(() => {
//   const timer = setTimeout(() => {
//     Animated.timing(fadeAnim, {
//       toValue: 0,
//       duration: 800,
//       useNativeDriver: true,
//     }).start(() => setShowLogo(false));
//   }, 2000);

//   const checkLoginState = async () => {
//     const storedUsername = await AsyncStorage.getItem('username');
//     const storedPassword = await AsyncStorage.getItem('password');

//     const hasHardware = await LocalAuthentication.hasHardwareAsync();
//     const isEnrolled = await LocalAuthentication.isEnrolledAsync();

//     // Enable fingerprint button
//     setCanUseBiometric(hasHardware && isEnrolled && storedUsername && storedPassword);

//     // If no saved credentials → stop here (user must login manually)
//     if (!storedUsername || !storedPassword) return;

//     // Auto biometric login
//     const result = await biometricLogin();
//     if (result) {
//       animateSuccess(); // This will navigate to MainTabs
//     }
//   };

//   checkLoginState();

//   return () => clearTimeout(timer);
// }, []);



//   const handleLogin = async () => {
//     setError('');
//     try {
//       const result = await login(form.username, form.password);
//       if (!result.requires2FA) {
//         animateSuccess();
//       }
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   const handle2FAVerify = async () => {
//     setError('');
//     try {
//       const result = await verify2FA(code);
//       if (result.success) {
//         animateSuccess();
//       }
//     } catch (err) {
//       setError(err.message || 'Invalid code');
//     }
//   };

//   const animateSuccess = () => {
//     setLoginSuccess(true);
//     Animated.parallel([
//       Animated.timing(successFade, {
//         toValue: 1,
//         duration: 500,
//         useNativeDriver: true,
//       }),
//       Animated.spring(successScale, {
//         toValue: 1,
//         useNativeDriver: true,
//       }),
//     ]).start();
//     setTimeout(() => {
//        navigation.navigate('MainTabs');
//     }, 2000);
//   };

//   if (loginSuccess) {
//     return (
//       <Animated.View
//         style={[
//           styles.center,
//           {
//             opacity: successFade,
//             transform: [{ scale: successScale }],
//           },
//         ]}
//       >
//         <LottieView
//           source={require('../../assets/success.json')}
//           autoPlay
//           loop={false}
//           style={{ width: wp('35%'), height: wp('35%') }}
//         />
//         <Text style={styles.successTitle}>Login Successful</Text>
//         <Text style={styles.successText}>Redirecting...</Text>
//       </Animated.View>
//     );
//   }

//   if (showLogo) {
//     return (
//       <Animated.View
//         style={[styles.center, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}
//       >
//         <Image
//           source={require('../../assets/Logo.png')}
//           style={{ width: wp('45%'), height: wp('45%') }}
//           resizeMode="contain"
//         />
//       </Animated.View>
//     );
//   }

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//       style={styles.container}
//     >
//       <ScrollView contentContainerStyle={styles.scroll}>
//         <View style={styles.logoContainer}>
//           <Image
//             source={require('../../assets/Logo.png')}
//             style={styles.logo}
//             resizeMode="contain"
//           />
//           <Text style={styles.title}>Welcome to OrbitEdu</Text>
//           <Text style={styles.subtitle}>Please Login to continue</Text>
//         </View>

//         {pending2FA ? (
//           <>
//             <TextInput
//               label="Enter 2FA Code"
//               value={code}
//               onChangeText={setCode}
//               keyboardType="numeric"
//               mode="outlined"
//               style={styles.input}
//               outlineStyle={{ borderColor: 'lightgray' }}
//               contentStyle={styles.inputContent}
//               theme={{ roundness: 5 }}
//             />
//             {error ? <Text style={styles.errorText}>{error}</Text> : null}
//             <Button
//               mode="contained"
//               onPress={handle2FAVerify}
//               style={styles.button}
//               contentStyle={styles.buttonContent}
//             >
//               Verify 2FA
//             </Button>
//           </>
//         ) : !canUseBiometric ? (
//           <>
//             <TextInput
//               label="Username"
//               value={form.username}
//               onChangeText={(val) => setForm({ ...form, username: val })}
//               mode="outlined"
//               autoCapitalize="none"
//               style={styles.input}
//               outlineStyle={{ borderColor: 'lightgray' }}
//               contentStyle={styles.inputContent}
//               theme={{ roundness: 5 }}
//             />
//             <TextInput
//               label="Password"
//               value={form.password}
//               onChangeText={(val) => setForm({ ...form, password: val })}
//               secureTextEntry
//               mode="outlined"
//               style={styles.input}
//               outlineStyle={{ borderColor: 'lightgray' }}
//               contentStyle={styles.inputContent}
//               theme={{ roundness: 5 }}
//             />
//             {error ? <Text style={styles.errorText}>{error}</Text> : null}
//             <Button
//               mode="contained"
//               onPress={handleLogin}
//               style={styles.button}
//               contentStyle={styles.buttonContent}
//             >
//               Sign In
//             </Button>
//           </>
//         ) : (
//           <View style={styles.fingerprintContainer}>
//             <Text style={styles.fingerprintTitle}>Login with Fingerprint</Text>
//             <Button
//               icon="fingerprint"
//               mode="contained"
//               onPress={async () => {
//                 const success = await biometricLogin();
//                 if (success) {
//                   animateSuccess();
//                 } else {
//                   setError('Fingerprint authentication failed or 2FA required');
//                 }
//               }}
//               contentStyle={styles.fingerprintButtonContent}
//               style={styles.fingerprintButton}
//               labelStyle={{ fontSize: hp('2%') }}
//             >
//               Use Fingerprint
//             </Button>
//             {error ? <Text style={styles.errorText}>{error}</Text> : null}
//           </View>
//         )}

//         <Text style={styles.footer}>
//           © {new Date().getFullYear()} OrbitEdu
//         </Text>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'white',
//   },
//   scroll: {
//     flexGrow: 1,
//     justifyContent: 'center',
//     paddingHorizontal: wp('8%'),
//     paddingVertical: hp('5%'),
//   },
//   logoContainer: {
//     alignItems: 'center',
//     marginBottom: hp('2%'),
//   },
//   logo: {
//     width: wp('50%'),
//     height: wp('50%'),
//     marginBottom: hp('0%'),
//   },
//   title: {
//     fontSize: hp('2.4%'),
//     fontWeight: '800',
//     color: '#111827',
//     marginTop: hp('1.5%')
//   },
//   subtitle: {
//     fontSize: hp('1.8%'),
//     color: '#6b7280',
//     padding: hp('1%'),
//     marginTop: hp('0.5%'),
//   },
//   input: {
//     marginBottom: hp('2%'),
//     backgroundColor: 'white',
//   },
//   inputContent: {
//     height: hp('6%'),
//     fontSize: hp('1.8%'),
//   },
//   button: {
//     borderRadius: wp('1.5%'),
//     backgroundColor: '#bfcc25',
//     marginTop: hp('1%'),
//   },
//   buttonContent: {
//     paddingVertical: hp('0.5%'),
//   },
//   errorText: {
//     color: 'red',
//     fontSize: hp('1.5%'),
//     marginBottom: hp('1%'),
//     textAlign: 'center',
//   },
//   footer: {
//     fontSize: hp('1.3%'),
//     textAlign: 'center',
//     color: '#9ca3af',
//     marginTop: hp('4%'),
//   },
//   successTitle: {
//     fontSize: hp('2.2%'),
//     fontWeight: '600',
//     color: '#2563eb',
//     marginTop: hp('1%'),
//   },
//   successText: {
//     fontSize: hp('1.6%'),
//     color: '#6b7280',
//     marginTop: hp('0.5%'),
//   },
//   center: {
//     flex: 1,
//     backgroundColor: 'white',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   fingerprintContainer: {
//     alignItems: 'center',
//     marginTop: hp('5%'),
//     paddingHorizontal: wp('10%'),
//   },
//   fingerprintTitle: {
//     fontSize: hp('2%'),
//     fontWeight: 'bold',
//     color: '#1f2937',
//     marginBottom: hp('3%'),
//   },
//   fingerprintButton: {
//     backgroundColor: '#2563eb',
//     borderRadius: wp('1.2%'),
//     paddingHorizontal: wp('4%'),
//   },
//   fingerprintButtonContent: {
//     paddingVertical: hp('0.5%'),
//   },
// });




// import React, { useState, useContext, useEffect, useRef } from 'react';
// import {
//   View,
//   StyleSheet,
//   Image,
//   Animated,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
// } from 'react-native';
// import { TextInput, Button, Text, Checkbox } from 'react-native-paper';
// import LottieView from 'lottie-react-native';
// import { AuthContext } from '../context/AuthContext';
// import { useNavigation } from '@react-navigation/native';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import * as LocalAuthentication from 'expo-local-authentication';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import Ionicons from '@expo/vector-icons/Ionicons';

// const PRIMARY = '#bfcc25'; // ✅ Add this

// export default function LoginScreen() {
//   const { login, verify2FA, biometricLogin, pending2FA, user, setUser } = useContext(AuthContext);
//   const navigation = useNavigation();

//   const [form, setForm] = useState({ username: '', password: '' });
//   const [code, setCode] = useState('');
//   const [error, setError] = useState('');
//   const [loginSuccess, setLoginSuccess] = useState(false);
//   const [showLogo, setShowLogo] = useState(true);
//   const [canUseBio, setCanUseBio] = useState(false);
//   const [showBioButton, setShowBioButton] = useState(false); // ✅ control biometric button

//   const [tokenExists, setTokenExists] = useState(false); // token in storage

//   const [userAgreed, setUserAgreed] = useState(false);

//   const fadeAnim = useRef(new Animated.Value(1)).current;
//   const scaleAnim = useRef(new Animated.Value(1)).current;
//   const successFade = useRef(new Animated.Value(0)).current;
//   const successScale = useRef(new Animated.Value(0.8)).current;

//   // --- SESSION RESTORE & BIOMETRIC ---
//   useEffect(() => {
//     const init = async () => {
//       const timer = setTimeout(() => {
//         Animated.timing(fadeAnim, {
//           toValue: 0,
//           duration: 800,
//           useNativeDriver: true,
//         }).start(() => setShowLogo(false));
//       }, 2000);

//       const hasHardware = await LocalAuthentication.hasHardwareAsync();
//       const isEnrolled = await LocalAuthentication.isEnrolledAsync();
//       // const token = await AsyncStorage.getItem('token');
//       const token = await AsyncStorage.getItem('token');
// const username = await AsyncStorage.getItem('username');

// const bioAvailable = hasHardware && isEnrolled && !!token && !!username;
// setShowBioButton(bioAvailable);


//     //  const token = await AsyncStorage.getItem('token');
//     if (token && username) {
//       setUser({ token, username });
//       animateSuccess();
//     }

//     return () => clearTimeout(timer);
//   };
//   init();
// }, []);

//   // --- LOGIN HANDLERS ---
//   const handleLogin = async () => {
//     if (!userAgreed) {
//       setError('You must accept the user agreement to continue.');
//       return;
//     }

//     setError('');
//     try {
//       const result = await login(form.username, form.password);
//       if (!result.requires2FA) {
//         animateSuccess();
//       }
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   const handle2FAVerify = async () => {
//     setError('');
//     try {
//       const result = await verify2FA(code);
//       if (result.success) {
//         animateSuccess();
//       }
//     } catch (err) {
//       setError(err.message || 'Invalid code');
//     }
//   };

//   // const animateSuccess = () => {
//   //   setLoginSuccess(true);
//   //   Animated.parallel([
//   //     Animated.timing(successFade, {
//   //       toValue: 1,
//   //       duration: 500,
//   //       useNativeDriver: true,
//   //     }),
//   //     Animated.spring(successScale, {
//   //       toValue: 1,
//   //       useNativeDriver: true,
//   //     }),
//   //   ]).start();
//   //   setTimeout(() => {
//   //     navigation.navigate('MainTabs');
//   //   }, 2000);
//   // };

//  const animateSuccess = async () => {
//   setLoginSuccess(true);

//   Animated.parallel([
//     Animated.timing(successFade, {
//       toValue: 1,
//       duration: 500,
//       useNativeDriver: true,
//     }),
//     Animated.spring(successScale, {
//       toValue: 1,
//       useNativeDriver: true,
//     }),
//   ]).start(async () => {
//     // Wait 1 second for animation to settle
//     await new Promise(res => setTimeout(res, 1000));

//     // Get role from AsyncStorage (for parents)
//     const storedRole = await AsyncStorage.getItem('role');

//     if (storedRole === 'parent') {
//       navigation.reset({
//         index: 0,
//         routes: [{ name: 'ParentTabs' }],
//       });
//     } else if (storedRole === 'teacher' || storedRole === 'clerk') {
//       navigation.reset({
//         index: 0,
//         routes: [{ name: 'StaffTabs' }],
//       });
//     }
//   });
// };



//   // --- RENDER LOGIC ---
//   if (loginSuccess) {
//     return (
//       <Animated.View style={[styles.center, { opacity: successFade, transform: [{ scale: successScale }] }]}>
//         <LottieView
//           source={require('../../assets/success.json')}
//           autoPlay
//           loop={false}
//           style={{ width: wp('35%'), height: wp('35%') }}
//         />
//         <Text style={styles.successTitle}>Login Successful</Text>
//         <Text style={styles.successText}>Redirecting...</Text>
//       </Animated.View>
//     );
//   }

//   if (showLogo) {
//     return (
//       <Animated.View style={[styles.center, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
//         <Image
//           source={require('../../assets/Logo.png')}
//           style={{ width: wp('45%'), height: wp('45%') }}
//           resizeMode="contain"
//         />
//       </Animated.View>
//     );
//   }

//   return (
//     <KeyboardAvoidingView
//       style={{ flex: 1, backgroundColor: 'white' }}
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       keyboardVerticalOffset={Platform.OS === 'ios' ? hp('10%') : 0}
//     >
//       <ScrollView
//         contentContainerStyle={styles.scroll}
//         keyboardShouldPersistTaps="handled"
//         showsVerticalScrollIndicator={false}
//       >
//         <View style={styles.logoContainer}>
//           <Image source={require('../../assets/Logo.png')} style={styles.logo} resizeMode="contain" />
//           <Text style={styles.title}>Welcome to OrbitEdu</Text>
//           <Text style={styles.subtitle}>Please Login to continue</Text>
//         </View>

//         {pending2FA ? (
//           <>
//             <TextInput
//               label="Enter 2FA Code"
//               value={code}
//               onChangeText={setCode}
//               keyboardType="numeric"
//               mode="outlined"
//               style={styles.input}
//               contentStyle={styles.inputContent}
//               theme={{ roundness: 5 }}
//               activeOutlineColor='#bfcc25'
//             />
//             {error ? <Text style={styles.errorText}>{error}</Text> : null}
//             <Button mode="contained" onPress={handle2FAVerify} style={styles.button} contentStyle={styles.buttonContent}>
//               Verify 2FA
//             </Button>
//           </>
//         ) : !showBioButton ? (
//           <>
//             <TextInput
//               label="Username"
//               value={form.username}
//               onChangeText={(val) => setForm({ ...form, username: val })}
//               mode="outlined"
//               autoCapitalize="none"
//               style={styles.input}
//               contentStyle={styles.inputContent}
//               activeOutlineColor='#bfcc25'
//               theme={{ roundness: 5 }}
//             />
//             <TextInput
//               label="Password"
//               value={form.password}
//               onChangeText={(val) => setForm({ ...form, password: val })}
//               secureTextEntry
//               // keyboardType='numeric'
//               mode="outlined"
//               style={styles.input}
//               contentStyle={styles.inputContent}
//               activeOutlineColor='#bfcc25'
//               theme={{ roundness: 5 }}
//             />

//             {/* User Agreement */}
//             <View style={styles.agreementRow}>
//               <Checkbox
//                 status={userAgreed ? 'checked' : 'unchecked'}
//                 onPress={() => setUserAgreed(!userAgreed)}
//                 color={PRIMARY}
//               />
//               <Text style={styles.agreementText}>
//                 I agree to the <Text style={{ fontWeight: 'bold' }}>Terms of Service</Text> and <Text style={{ fontWeight: 'bold' }}>Privacy Policy</Text>.
//               </Text>
//             </View>

//             {error ? <Text style={styles.errorText}>{error}</Text> : null}
//             <Button mode="contained" onPress={handleLogin} style={styles.button} contentStyle={styles.buttonContent}>
//               Sign In
//             </Button>
//           </>
//         ) : (
//           <View style={styles.fingerprintContainer}>
//             <Text style={styles.fingerprintTitle}>Login with Fingerprint / FaceID</Text>
//             {/* <Button
//               icon="fingerprint"
//               mode="contained"
//               onPress={async () => {
//                 const success = await biometricLogin();
//                 if (success) animateSuccess();
//                 else setError('Authentication failed. Please try again.');
//               }}
//               contentStyle={styles.fingerprintButtonContent}
//               style={styles.fingerprintButton}
//               labelStyle={{ fontSize: hp('2%') }}
//             >
//               Use Biometric
//             </Button> */}

//             <Button
//               icon="fingerprint"
//               mode="contained"
//              onPress={async () => {
//     setError('');
//     const success = await biometricLogin();

//     if (success) {
//       animateSuccess();
//     } else if (pending2FA) {
//       setError('Biometric cannot bypass 2FA, please enter your code.');
//     } else {
//       setError('Biometric login unavailable. Please sign in with password.');
//     }
//   }}
//               contentStyle={styles.fingerprintButtonContent}
//               style={styles.fingerprintButton}
//               labelStyle={{ fontSize: hp('2%') }}
//             >
//               Use Biometric
//             </Button>



//             {error ? <Text style={styles.errorText}>{error}</Text> : null}
//           </View>
//         )}

//         <Text style={styles.footer}>
//           © {new Date().getFullYear()} OrbitEdu. By signing in, you agree to our Terms of Service and Privacy Policy.
//         </Text>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'white',
//   },

//   scroll: {
//     flexGrow: 1,
//     justifyContent: 'center',
//     paddingHorizontal: wp('8%'),
//     paddingVertical: hp('0%'),
//     backgroundColor: 'white'
//   },

//   logoContainer: {
//     alignItems: 'center',
//     marginBottom: hp('2%'),
//   },

//   logo: {
//     width: wp('50%'),
//     height: wp('50%'),
//     marginBottom: hp('0%'),
//   },

//   title: {
//     fontSize: hp('2.4%'),
//     fontWeight: '800',
//     color: '#111827',
//     marginTop: hp('1.5%'),
//   },

//   subtitle: {
//     fontSize: hp('1.8%'),
//     color: '#6b7280',
//     padding: hp('1%'),
//     marginTop: hp('0.5%'),
//   },

//   input: {
//     marginBottom: hp('2%'),
//     backgroundColor: 'white',
//   },

//   inputContent: {
//     height: hp('6%'),
//     fontSize: hp('1.8%'),
//   },

//   button: {
//     borderRadius: wp('1%'),
//     backgroundColor: PRIMARY,
//     marginTop: hp('1%'),
//   },

//   buttonContent: {
//     paddingVertical: hp('0.5%'),
//   },

//   errorText: {
//     color: 'red',
//     fontSize: hp('1.5%'),
//     marginBottom: hp('1%'),
//     textAlign: 'center',
//   },

//   footer: {
//     fontSize: hp('1.3%'),
//     textAlign: 'center',
//     color: '#9ca3af',
//     marginTop: hp('4%'),
//   },

//   successTitle: {
//     fontSize: hp('2.2%'),
//     fontWeight: '600',
//     color: '#2563eb',
//     marginTop: hp('1%'),
//   },

//   successText: {
//     fontSize: hp('1.6%'),
//     color: '#6b7280',
//     marginTop: hp('0.5%'),
//   },

//   center: {
//     flex: 1,
//     backgroundColor: 'white',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   fingerprintContainer: {
//     alignItems: 'center',
//     marginTop: hp('5%'),
//     paddingHorizontal: wp('10%'),
//   },

//   fingerprintTitle: {
//     fontSize: hp('2%'),
//     fontWeight: 'bold',
//     color: '#1f2937',
//     marginBottom: hp('3%'),
//   },

//   fingerprintButton: {
//     backgroundColor: '#2563eb',
//     borderRadius: wp('1.2%'),
//     paddingHorizontal: wp('4%'),
//   },

//   fingerprintButtonContent: {
//     paddingVertical: hp('0.5%'),
//   },

//   agreementRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: hp('1%'),
//   },

//   agreementText: {
//     fontSize: hp('1.5%'),
//     flexShrink: 1,
//     color: '#374151',
//   },
// });




// import React, { useState, useContext, useEffect, useRef } from 'react';
// import {
//   View,
//   StyleSheet,
//   Image,
//   Animated,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
// } from 'react-native';
// import { TextInput, Button, Text } from 'react-native-paper';
// import LottieView from 'lottie-react-native';
// import { AuthContext } from '../context/AuthContext';
// import { useNavigation } from '@react-navigation/native';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import * as LocalAuthentication from 'expo-local-authentication';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function LoginScreen() {
//   const {
//     login,
//     verify2FA,
//     biometricLogin,
//     pending2FA,
//   } = useContext(AuthContext);

//   const [canUseBiometric, setCanUseBiometric] = useState(false);
//   const [form, setForm] = useState({ username: '', password: '' });
//   const [code, setCode] = useState('');
//   const [error, setError] = useState('');
//   const [loginSuccess, setLoginSuccess] = useState(false);
//   const [showLogo, setShowLogo] = useState(true);
//   const navigation = useNavigation();

//   const fadeAnim = useRef(new Animated.Value(1)).current;
//   const scaleAnim = useRef(new Animated.Value(1)).current;
//   const successFade = useRef(new Animated.Value(0)).current;
//   const successScale = useRef(new Animated.Value(0.8)).current;

//   // useEffect(() => {
//   //   const timer = setTimeout(() => {
//   //     Animated.timing(fadeAnim, {
//   //       toValue: 0,
//   //       duration: 800,
//   //       useNativeDriver: true,
//   //     }).start(() => setShowLogo(false));
//   //   }, 2000);

//   //   const checkBiometric = async () => {
//   //     const hasHardware = await LocalAuthentication.hasHardwareAsync();
//   //     const isEnrolled = await LocalAuthentication.isEnrolledAsync();
//   //     const storedUsername = await AsyncStorage.getItem('username');
//   //     const storedPassword = await AsyncStorage.getItem('password');

//   //     setCanUseBiometric(hasHardware && isEnrolled && storedUsername && storedPassword);
//   //   };

//   //   checkBiometric();

//   //   return () => clearTimeout(timer);
//   // }, []);


//   useEffect(() => {
//   const timer = setTimeout(() => {
//     Animated.timing(fadeAnim, {
//       toValue: 0,
//       duration: 800,
//       useNativeDriver: true,
//     }).start(() => setShowLogo(false));
//   }, 2000);

//   const checkLoginState = async () => {
//     const storedUsername = await AsyncStorage.getItem('username');
//     const storedPassword = await AsyncStorage.getItem('password');

//     const hasHardware = await LocalAuthentication.hasHardwareAsync();
//     const isEnrolled = await LocalAuthentication.isEnrolledAsync();

//     // Enable fingerprint button
//     setCanUseBiometric(hasHardware && isEnrolled && storedUsername && storedPassword);

//     // If no saved credentials → stop here (user must login manually)
//     if (!storedUsername || !storedPassword) return;

//     // Auto biometric login
//     const result = await biometricLogin();
//     if (result) {
//       animateSuccess(); // This will navigate to MainTabs
//     }
//   };

//   checkLoginState();

//   return () => clearTimeout(timer);
// }, []);



//   const handleLogin = async () => {
//     setError('');
//     try {
//       const result = await login(form.username, form.password);
//       if (!result.requires2FA) {
//         animateSuccess();
//       }
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   const handle2FAVerify = async () => {
//     setError('');
//     try {
//       const result = await verify2FA(code);
//       if (result.success) {
//         animateSuccess();
//       }
//     } catch (err) {
//       setError(err.message || 'Invalid code');
//     }
//   };

//   const animateSuccess = () => {
//     setLoginSuccess(true);
//     Animated.parallel([
//       Animated.timing(successFade, {
//         toValue: 1,
//         duration: 500,
//         useNativeDriver: true,
//       }),
//       Animated.spring(successScale, {
//         toValue: 1,
//         useNativeDriver: true,
//       }),
//     ]).start();
//     setTimeout(() => {
//        navigation.navigate('MainTabs');
//     }, 2000);
//   };

//   if (loginSuccess) {
//     return (
//       <Animated.View
//         style={[
//           styles.center,
//           {
//             opacity: successFade,
//             transform: [{ scale: successScale }],
//           },
//         ]}
//       >
//         <LottieView
//           source={require('../../assets/success.json')}
//           autoPlay
//           loop={false}
//           style={{ width: wp('35%'), height: wp('35%') }}
//         />
//         <Text style={styles.successTitle}>Login Successful</Text>
//         <Text style={styles.successText}>Redirecting...</Text>
//       </Animated.View>
//     );
//   }

//   if (showLogo) {
//     return (
//       <Animated.View
//         style={[styles.center, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}
//       >
//         <Image
//           source={require('../../assets/Logo.png')}
//           style={{ width: wp('45%'), height: wp('45%') }}
//           resizeMode="contain"
//         />
//       </Animated.View>
//     );
//   }

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//       style={styles.container}
//     >
//       <ScrollView contentContainerStyle={styles.scroll}>
//         <View style={styles.logoContainer}>
//           <Image
//             source={require('../../assets/Logo.png')}
//             style={styles.logo}
//             resizeMode="contain"
//           />
//           <Text style={styles.title}>Welcome to OrbitEdu</Text>
//           <Text style={styles.subtitle}>Please Login to continue</Text>
//         </View>

//         {pending2FA ? (
//           <>
//             <TextInput
//               label="Enter 2FA Code"
//               value={code}
//               onChangeText={setCode}
//               keyboardType="numeric"
//               mode="outlined"
//               style={styles.input}
//               outlineStyle={{ borderColor: 'lightgray' }}
//               contentStyle={styles.inputContent}
//               theme={{ roundness: 5 }}
//             />
//             {error ? <Text style={styles.errorText}>{error}</Text> : null}
//             <Button
//               mode="contained"
//               onPress={handle2FAVerify}
//               style={styles.button}
//               contentStyle={styles.buttonContent}
//             >
//               Verify 2FA
//             </Button>
//           </>
//         ) : !canUseBiometric ? (
//           <>
//             <TextInput
//               label="Username"
//               value={form.username}
//               onChangeText={(val) => setForm({ ...form, username: val })}
//               mode="outlined"
//               autoCapitalize="none"
//               style={styles.input}
//               outlineStyle={{ borderColor: 'lightgray' }}
//               contentStyle={styles.inputContent}
//               theme={{ roundness: 5 }}
//             />
//             <TextInput
//               label="Password"
//               value={form.password}
//               onChangeText={(val) => setForm({ ...form, password: val })}
//               secureTextEntry
//               mode="outlined"
//               style={styles.input}
//               outlineStyle={{ borderColor: 'lightgray' }}
//               contentStyle={styles.inputContent}
//               theme={{ roundness: 5 }}
//             />
//             {error ? <Text style={styles.errorText}>{error}</Text> : null}
//             <Button
//               mode="contained"
//               onPress={handleLogin}
//               style={styles.button}
//               contentStyle={styles.buttonContent}
//             >
//               Sign In
//             </Button>
//           </>
//         ) : (
//           <View style={styles.fingerprintContainer}>
//             <Text style={styles.fingerprintTitle}>Login with Fingerprint</Text>
//             <Button
//               icon="fingerprint"
//               mode="contained"
//               onPress={async () => {
//                 const success = await biometricLogin();
//                 if (success) {
//                   animateSuccess();
//                 } else {
//                   setError('Fingerprint authentication failed or 2FA required');
//                 }
//               }}
//               contentStyle={styles.fingerprintButtonContent}
//               style={styles.fingerprintButton}
//               labelStyle={{ fontSize: hp('2%') }}
//             >
//               Use Fingerprint
//             </Button>
//             {error ? <Text style={styles.errorText}>{error}</Text> : null}
//           </View>
//         )}

//         <Text style={styles.footer}>
//           © {new Date().getFullYear()} OrbitEdu
//         </Text>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'white',
//   },
//   scroll: {
//     flexGrow: 1,
//     justifyContent: 'center',
//     paddingHorizontal: wp('8%'),
//     paddingVertical: hp('5%'),
//   },
//   logoContainer: {
//     alignItems: 'center',
//     marginBottom: hp('2%'),
//   },
//   logo: {
//     width: wp('50%'),
//     height: wp('50%'),
//     marginBottom: hp('0%'),
//   },
//   title: {
//     fontSize: hp('2.4%'),
//     fontWeight: '800',
//     color: '#111827',
//     marginTop: hp('1.5%')
//   },
//   subtitle: {
//     fontSize: hp('1.8%'),
//     color: '#6b7280',
//     padding: hp('1%'),
//     marginTop: hp('0.5%'),
//   },
//   input: {
//     marginBottom: hp('2%'),
//     backgroundColor: 'white',
//   },
//   inputContent: {
//     height: hp('6%'),
//     fontSize: hp('1.8%'),
//   },
//   button: {
//     borderRadius: wp('1.5%'),
//     backgroundColor: '#bfcc25',
//     marginTop: hp('1%'),
//   },
//   buttonContent: {
//     paddingVertical: hp('0.5%'),
//   },
//   errorText: {
//     color: 'red',
//     fontSize: hp('1.5%'),
//     marginBottom: hp('1%'),
//     textAlign: 'center',
//   },
//   footer: {
//     fontSize: hp('1.3%'),
//     textAlign: 'center',
//     color: '#9ca3af',
//     marginTop: hp('4%'),
//   },
//   successTitle: {
//     fontSize: hp('2.2%'),
//     fontWeight: '600',
//     color: '#2563eb',
//     marginTop: hp('1%'),
//   },
//   successText: {
//     fontSize: hp('1.6%'),
//     color: '#6b7280',
//     marginTop: hp('0.5%'),
//   },
//   center: {
//     flex: 1,
//     backgroundColor: 'white',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   fingerprintContainer: {
//     alignItems: 'center',
//     marginTop: hp('5%'),
//     paddingHorizontal: wp('10%'),
//   },
//   fingerprintTitle: {
//     fontSize: hp('2%'),
//     fontWeight: 'bold',
//     color: '#1f2937',
//     marginBottom: hp('3%'),
//   },
//   fingerprintButton: {
//     backgroundColor: '#2563eb',
//     borderRadius: wp('1.2%'),
//     paddingHorizontal: wp('4%'),
//   },
//   fingerprintButtonContent: {
//     paddingVertical: hp('0.5%'),
//   },
// });




import React, { useState, useContext, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Image,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { TextInput, Button, Text, Checkbox } from 'react-native-paper';
import LottieView from 'lottie-react-native';
import { AuthContext } from '../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import * as LocalAuthentication from 'expo-local-authentication';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from '@expo/vector-icons/Ionicons';

const PRIMARY = '#bfcc25'; // ✅ Add this

export default function LoginScreen() {
  const { login, verify2FA, biometricLogin, pending2FA, user, setUser } = useContext(AuthContext);
  const navigation = useNavigation();

  const [form, setForm] = useState({ username: '', password: '' });
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [showLogo, setShowLogo] = useState(true);
  const [canUseBio, setCanUseBio] = useState(false);
  const [showBioButton, setShowBioButton] = useState(false); // ✅ control biometric button

  const [tokenExists, setTokenExists] = useState(false); // token in storage

  const [userAgreed, setUserAgreed] = useState(false);

  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const successFade = useRef(new Animated.Value(0)).current;
  const successScale = useRef(new Animated.Value(0.8)).current;

  // --- SESSION RESTORE & BIOMETRIC ---
  useEffect(() => {
    const init = async () => {
      const timer = setTimeout(() => {
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }).start(() => setShowLogo(false));
      }, 2000);

      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      // const token = await AsyncStorage.getItem('token');
      const token = await AsyncStorage.getItem('token');
const username = await AsyncStorage.getItem('username');

const bioAvailable = hasHardware && isEnrolled && !!token && !!username;
setShowBioButton(bioAvailable);


    //  const token = await AsyncStorage.getItem('token');
    if (token && username) {
      setUser({ token, username });
      animateSuccess();
    }

    return () => clearTimeout(timer);
  };
  init();
}, []);

  // --- LOGIN HANDLERS ---
  const handleLogin = async () => {
    if (!userAgreed) {
      setError('You must accept the user agreement to continue.');
      return;
    }

    setError('');
    try {
      const result = await login(form.username, form.password);
      if (!result.requires2FA) {
        animateSuccess();
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handle2FAVerify = async () => {
    setError('');
    try {
      const result = await verify2FA(code);
      if (result.success) {
        animateSuccess();
      }
    } catch (err) {
      setError(err.message || 'Invalid code');
    }
  };

  // const animateSuccess = () => {
  //   setLoginSuccess(true);
  //   Animated.parallel([
  //     Animated.timing(successFade, {
  //       toValue: 1,
  //       duration: 500,
  //       useNativeDriver: true,
  //     }),
  //     Animated.spring(successScale, {
  //       toValue: 1,
  //       useNativeDriver: true,
  //     }),
  //   ]).start();
  //   setTimeout(() => {
  //     navigation.navigate('MainTabs');
  //   }, 2000);
  // };

 const animateSuccess = async () => {
  setLoginSuccess(true);

  Animated.parallel([
    Animated.timing(successFade, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }),
    Animated.spring(successScale, {
      toValue: 1,
      useNativeDriver: true,
    }),
  ]).start(async () => {
    // Wait 1 second for animation to settle
    await new Promise(res => setTimeout(res, 1000));

    // Get role from AsyncStorage (for parents)
    const storedRole = await AsyncStorage.getItem('role');

    if (storedRole === 'parent') {
      navigation.reset({
        index: 0,
        routes: [{ name: 'ParentTabs' }],
      });
    } else if (storedRole === 'teacher' || storedRole === 'clerk') {
      navigation.reset({
        index: 0,
        routes: [{ name: 'StaffTabs' }],
      });
    }
  });
};



  // --- RENDER LOGIC ---
  if (loginSuccess) {
    return (
      <Animated.View style={[styles.center, { opacity: successFade, transform: [{ scale: successScale }] }]}>
        <LottieView
          source={require('../../assets/success.json')}
          autoPlay
          loop={false}
          style={{ width: wp('35%'), height: wp('35%') }}
        />
        <Text style={styles.successTitle}>Login Successful</Text>
        <Text style={styles.successText}>Redirecting...</Text>
      </Animated.View>
    );
  }

  if (showLogo) {
    return (
      <Animated.View style={[styles.center, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        <Image
          source={require('../../assets/Logo.png')}
          style={{ width: wp('45%'), height: wp('45%') }}
          resizeMode="contain"
        />
      </Animated.View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: 'white' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? hp('10%') : 0}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logoContainer}>
          <Image source={require('../../assets/Logo.png')} style={styles.logo} resizeMode="contain" />
          <Text style={styles.title}>Welcome to OrbitEdu</Text>
          <Text style={styles.subtitle}>Please Login to continue</Text>
        </View>

        {pending2FA ? (
          <>
            <TextInput
              label="Enter 2FA Code"
              value={code}
              onChangeText={setCode}
              keyboardType="numeric"
              mode="outlined"
              style={styles.input}
              contentStyle={styles.inputContent}
              theme={{ roundness: 5 }}
              activeOutlineColor='#bfcc25'
            />
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            <Button mode="contained" onPress={handle2FAVerify} style={styles.button} contentStyle={styles.buttonContent}>
              Verify 2FA
            </Button>
          </>
        ) : !showBioButton ? (
          <>
            <TextInput
              label="Username"
              value={form.username}
              onChangeText={(val) => setForm({ ...form, username: val })}
              mode="outlined"
              autoCapitalize="none"
              style={styles.input}
              contentStyle={styles.inputContent}
              activeOutlineColor='#bfcc25'
              theme={{ roundness: 5 }}
            />
            <TextInput
              label="Password"
              value={form.password}
              onChangeText={(val) => setForm({ ...form, password: val })}
              secureTextEntry
              // keyboardType='numeric'
              mode="outlined"
              style={styles.input}
              contentStyle={styles.inputContent}
              activeOutlineColor='#bfcc25'
              theme={{ roundness: 5 }}
            />

            {/* User Agreement */}
            <View style={styles.agreementRow}>
              <Checkbox
                status={userAgreed ? 'checked' : 'unchecked'}
                onPress={() => setUserAgreed(!userAgreed)}
                color={PRIMARY}
              />
              <Text style={styles.agreementText}>
                I agree to the <Text style={{ fontWeight: 'bold' }}>Terms of Service</Text> and <Text style={{ fontWeight: 'bold' }}>Privacy Policy</Text>.
              </Text>
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            <Button mode="contained" onPress={handleLogin} style={styles.button} contentStyle={styles.buttonContent}>
              Sign In
            </Button>
          </>
        ) : (
          <View style={styles.fingerprintContainer}>
            <Text style={styles.fingerprintTitle}>Login with Fingerprint / FaceID</Text>
            {/* <Button
              icon="fingerprint"
              mode="contained"
              onPress={async () => {
                const success = await biometricLogin();
                if (success) animateSuccess();
                else setError('Authentication failed. Please try again.');
              }}
              contentStyle={styles.fingerprintButtonContent}
              style={styles.fingerprintButton}
              labelStyle={{ fontSize: hp('2%') }}
            >
              Use Biometric
            </Button> */}

            <Button
              icon="fingerprint"
              mode="contained"
             onPress={async () => {
    setError('');
    const success = await biometricLogin();

    if (success) {
      animateSuccess();
    } else if (pending2FA) {
      setError('Biometric cannot bypass 2FA, please enter your code.');
    } else {
      setError('Biometric login unavailable. Please sign in with password.');
    }
  }}
              contentStyle={styles.fingerprintButtonContent}
              style={styles.fingerprintButton}
              labelStyle={{ fontSize: hp('2%') }}
            >
              Use Biometric
            </Button>



            {error ? <Text style={styles.errorText}>{error}</Text> : null}
          </View>
        )}

        <Text style={styles.footer}>
          © {new Date().getFullYear()} OrbitEdu. By signing in, you agree to our Terms of Service and Privacy Policy.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },

  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: wp('8%'),
    paddingVertical: hp('0%'),
    backgroundColor: 'white'
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: hp('2%'),
  },

  logo: {
    width: wp('50%'),
    height: wp('50%'),
    marginBottom: hp('0%'),
  },

  title: {
    fontSize: hp('2.4%'),
    fontWeight: '800',
    color: '#111827',
    marginTop: hp('1.5%'),
  },

  subtitle: {
    fontSize: hp('1.8%'),
    color: '#6b7280',
    padding: hp('1%'),
    marginTop: hp('0.5%'),
  },

  input: {
    marginBottom: hp('2%'),
    backgroundColor: 'white',
  },

  inputContent: {
    height: hp('6%'),
    fontSize: hp('1.8%'),
  },

  button: {
    borderRadius: wp('1%'),
    backgroundColor: PRIMARY,
    marginTop: hp('1%'),
  },

  buttonContent: {
    paddingVertical: hp('0.5%'),
  },

  errorText: {
    color: 'red',
    fontSize: hp('1.5%'),
    marginBottom: hp('1%'),
    textAlign: 'center',
  },

  footer: {
    fontSize: hp('1.3%'),
    textAlign: 'center',
    color: '#9ca3af',
    marginTop: hp('4%'),
  },

  successTitle: {
    fontSize: hp('2.2%'),
    fontWeight: '600',
    color: '#2563eb',
    marginTop: hp('1%'),
  },

  successText: {
    fontSize: hp('1.6%'),
    color: '#6b7280',
    marginTop: hp('0.5%'),
  },

  center: {
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },

  fingerprintContainer: {
    alignItems: 'center',
    marginTop: hp('5%'),
    paddingHorizontal: wp('10%'),
  },

  fingerprintTitle: {
    fontSize: hp('2%'),
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: hp('3%'),
  },

  fingerprintButton: {
    backgroundColor: '#2563eb',
    borderRadius: wp('1.2%'),
    paddingHorizontal: wp('4%'),
  },

  fingerprintButtonContent: {
    paddingVertical: hp('0.5%'),
  },

  agreementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('1%'),
  },

  agreementText: {
    fontSize: hp('1.5%'),
    flexShrink: 1,
    color: '#374151',
  },
});
