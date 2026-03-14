// import React, { createContext, useState, useEffect } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import API from '../api/axios';
// import * as LocalAuthentication from 'expo-local-authentication';

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [pending2FA, setPending2FA] = useState(null);
//   const [role, setRoleState] = useState(null); // parent | teacher | clerk
//   const [parentAdmitted, setParentAdmitted] = useState(false);


//   /* -------------------- ROLE HANDLING -------------------- */
//   const setRole = async (selectedRole) => {
//     setRoleState(selectedRole);
//     await AsyncStorage.setItem('role', selectedRole);
//   };

//   const completeParentAdmission = async () => {
//     setParentAdmitted(true);
//     await AsyncStorage.setItem('parentAdmitted', 'true');
//   };

//   const resetRole = async () => {
//     // await AsyncStorage.multiRemove(['role', 'parentAdmitted']);
//     await AsyncStorage.multiRemove(['role', 'parentAdmitted', 'deviceTrusted', 'token']);
//     setRoleState(null);
//     setParentAdmitted(false);
//     setUser(null);
//   };

//   /* -------------------- LOGIN -------------------- */
//   const login = async (username, password) => {
//     const res = await API.post('/auth/login', { username, password });

//     if (res.data.twoFactorRequired) {
//       setPending2FA({ userId: res.data.userId, username, password });
//       return { requires2FA: true };
//     }

//     const token = res.data.token;
//     const userRole = res.data.role;

//     await AsyncStorage.setItem('token', token);
//     await AsyncStorage.setItem('username', username);
//     await AsyncStorage.setItem('password', password);
//     await AsyncStorage.setItem('deviceTrusted', 'true');

//     // await AsyncStorage.setItem('role', userRole);

//     // Only save the role if the API actually provided it
//   if (userRole) {
//     await AsyncStorage.setItem('role', userRole);
//     setRoleState(userRole); // Update the state as well
//   }


//     setUser({ username, token, role: userRole });
//     return { success: true };
//   };

//   const verify2FA = async (code) => {
//     if (!pending2FA) throw new Error('No pending 2FA verification');

//     const res = await API.post('/auth/2fa/verify', {
//       userId: pending2FA.userId,
//       token: code,
//     });

//     const token = res.data.token;
//     const userRole = res.data.role;

//     await AsyncStorage.setItem('token', token);
//     await AsyncStorage.setItem('username', pending2FA.username);
//     await AsyncStorage.setItem('password', pending2FA.password);
//     // await AsyncStorage.setItem('role', userRole);
//     await AsyncStorage.setItem('deviceTrusted', 'true');

//    if (userRole) {
//       await AsyncStorage.setItem('role', userRole);
//       setRoleState(userRole);
//     }

//     setUser({ username: pending2FA.username, token, role: userRole });
//     setPending2FA(null);
//     return { success: true };
//   };

//   /* -------------------- BIOMETRIC LOGIN -------------------- */
//   const biometricLogin = async () => {
//     const hasHardware = await LocalAuthentication.hasHardwareAsync();
//     const isEnrolled = await LocalAuthentication.isEnrolledAsync();
//     if (!hasHardware || !isEnrolled) return false;

//     const trusted = await AsyncStorage.getItem('deviceTrusted');
//     if (trusted !== 'true') return false; // only trusted devices

//     const result = await LocalAuthentication.authenticateAsync({
//       promptMessage: 'Login with fingerprint',
//       fallbackLabel: 'Use Password',
//     });

//     if (!result.success) return false;

//     const username = await AsyncStorage.getItem('username');
//     const password = await AsyncStorage.getItem('password');
//     if (!username || !password) return false;

//     // Silent login
//     const res = await API.post('/auth/login', { username, password });
//     if (res.data.twoFactorRequired) return false; // cannot bypass 2FA

//     const token = res.data.token;
//     await AsyncStorage.setItem('token', token);
//     setUser({ username, token });

//     return true;
//   };

//   /* -------------------- LOGOUT -------------------- */
//   const logout = async () => {
//     await AsyncStorage.removeItem('token');
//     await AsyncStorage.removeItem('deviceTrusted'); // Force 2FA on next full login
//     setUser(null);
//     setPending2FA(null);
//   };

//   /* -------------------- RESTORE SESSION -------------------- */
// //   const restoreSession = async () => {
// //     const token = await AsyncStorage.getItem('token');
// //     const username = await AsyncStorage.getItem('username');
// //     const storedRole = await AsyncStorage.getItem('role');
// //     const admitted = await AsyncStorage.getItem('parentAdmitted');
// //     if (token && username && storedRole) {
// //       setUser({ token, username, role: storedRole }); // <-- include role in user object
// //     } else if (token && username) {
// //       setUser({ token, username }); // fallback if role missing
// //     }

// //     if (storedRole) setRoleState(storedRole);
// //     if (admitted === 'true') setParentAdmitted(true);
// //   };

// //   useEffect(() => {
// //     restoreSession();
// //   }, []);

// //   return (
// //     <AuthContext.Provider
// //       value={{
// //         user,
// //         login,
// //         verify2FA,
// //         biometricLogin,
// //         logout,
// //         pending2FA,
// //         role,
// //         setRole,
// //         parentAdmitted,
// //         completeParentAdmission,
// //         resetRole,
// //       }}
// //     >
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // };

// /* -------------------- RESTORE SESSION -------------------- */
//   const restoreSession = async () => {
//     try {
//       const token = await AsyncStorage.getItem('token');
//       const username = await AsyncStorage.getItem('username');
//       const storedRole = await AsyncStorage.getItem('role');
//       const admitted = await AsyncStorage.getItem('parentAdmitted');
//       const isTrusted = await AsyncStorage.getItem('deviceTrusted');

//       // FIX: Only call setUser if the session is fully trusted (2FA passed)
//       if (token && username && isTrusted === 'true') {
//         setUser({ token, username, role: storedRole });
//       }

//       if (storedRole) setRoleState(storedRole);
//       if (admitted === 'true') setParentAdmitted(true);
//     } catch (e) {
//       console.error("Failed to restore session", e);
//     }
//   };

//   useEffect(() => {
//     restoreSession();
//   }, []);

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         login,
//         verify2FA,
//         biometricLogin,
//         logout,
//         pending2FA,
//         role,
//         setRole,
//         parentAdmitted,
//         completeParentAdmission,
//         resetRole,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };





import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuthentication from 'expo-local-authentication';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [pending2FA, setPending2FA] = useState(null);
  const [role, setRoleState] = useState(null);
  const [parentAdmitted, setParentAdmitted] = useState(false);

  /* -------------------- DUMMY USERS WITH 2FA -------------------- */
  const dummyUsers = [
    { username: 'parent', password: 'parent123', role: 'parent', twoFACode: '123456' },
    { username: 'teacher', password: 'teacher123', role: 'teacher', twoFACode: '123456' },
    { username: 'clerk', password: 'clerk123', role: 'clerk', twoFACode: '123456' },
  ];

  /* -------------------- ROLE HANDLING -------------------- */
  const setRole = async (selectedRole) => {
    setRoleState(selectedRole);
    await AsyncStorage.setItem('role', selectedRole);
  };

  const completeParentAdmission = async () => {
    setParentAdmitted(true);
    await AsyncStorage.setItem('parentAdmitted', 'true');
  };

  const resetRole = async () => {
    await AsyncStorage.multiRemove([
      'role',
      'parentAdmitted',
      'deviceTrusted',
      'token',
      'username',
      'password',
    ]);
    setRoleState(null);
    setParentAdmitted(false);
    setUser(null);
    setPending2FA(null);
  };

  /* -------------------- LOGIN -------------------- */
  const login = async (username, password) => {
    const matchedUser = dummyUsers.find(
      (u) => u.username === username && u.password === password
    );

    if (!matchedUser) return { success: false, message: 'Invalid credentials' };

    // Always require 2FA for all roles
    setPending2FA({ username, password, role: matchedUser.role, twoFACode: matchedUser.twoFACode });
    return { requires2FA: true };
  };

  /* -------------------- 2FA VERIFICATION -------------------- */
  const verify2FA = async (code) => {
    if (!pending2FA) throw new Error('No pending 2FA verification');

    if (code !== pending2FA.twoFACode) {
      return { success: false, message: 'Invalid 2FA code' };
    }

    const token = 'dummy-token-' + pending2FA.role;

    await AsyncStorage.setItem('token', token);
    await AsyncStorage.setItem('username', pending2FA.username);
    await AsyncStorage.setItem('password', pending2FA.password);
    await AsyncStorage.setItem('deviceTrusted', 'true');
    await AsyncStorage.setItem('role', pending2FA.role);
    
    // Add a small delay to ensure AsyncStorage completes
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Verify the role was stored correctly
    const verifyStoredRole = await AsyncStorage.getItem('role');
    console.log('2FA - Role stored in AsyncStorage:', pending2FA.role);
    console.log('2FA - Verified role from storage:', verifyStoredRole);

    // Set user with complete information including role
    const userData = { 
      username: pending2FA.username, 
      token, 
      role: pending2FA.role 
    };
    
    setUser(userData);
    setRoleState(pending2FA.role);
    setPending2FA(null);

    return { success: true, user: userData };
  };

  /* -------------------- BIOMETRIC LOGIN -------------------- */
  const biometricLogin = async () => {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      
      if (!hasHardware || !isEnrolled) {
        console.log('Biometric - No hardware or not enrolled');
        return false;
      }

      const trusted = await AsyncStorage.getItem('deviceTrusted');
      if (trusted !== 'true') {
        console.log('Biometric - Device not trusted');
        return false;
      }

      const username = await AsyncStorage.getItem('username');
      const password = await AsyncStorage.getItem('password');
      const storedRole = await AsyncStorage.getItem('role');
      
      console.log('Biometric - Retrieved from storage:', { username, storedRole });

      if (!username || !password) {
        console.log('Biometric - No stored credentials');
        return false;
      }

      // Authenticate with biometrics
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Login with Biometrics',
        fallbackLabel: 'Use Password',
      });

      if (!result.success) {
        console.log('Biometric - Authentication failed');
        return false;
      }

      const matchedUser = dummyUsers.find(
        (u) => u.username === username && u.password === password
      );
      
      if (!matchedUser) {
        console.log('Biometric - User not found in dummy users');
        return false;
      }

      const token = 'dummy-token-' + matchedUser.role;
      await AsyncStorage.setItem('token', token);
      
      // Set user with complete information
      const userData = { 
        username, 
        token, 
        role: matchedUser.role 
      };
      
      setUser(userData);
      setRoleState(matchedUser.role);
      
      console.log('Biometric - Login successful for role:', matchedUser.role);
      return true;
      
    } catch (error) {
      console.error('Biometric login error:', error);
      return false;
    }
  };

  /* -------------------- LOGOUT -------------------- */
  const logout = async () => {
    await AsyncStorage.multiRemove([
      'token',
      'deviceTrusted',
      'username',
      'password',
      'role',
      'parentAdmitted',
    ]);
    setUser(null);
    setPending2FA(null);
    setRoleState(null);
    setParentAdmitted(false);
  };

  /* -------------------- RESTORE SESSION -------------------- */
  const restoreSession = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const username = await AsyncStorage.getItem('username');
      const storedRole = await AsyncStorage.getItem('role');
      const admitted = await AsyncStorage.getItem('parentAdmitted');
      const isTrusted = await AsyncStorage.getItem('deviceTrusted');

      console.log('Restore session - Found:', { token: !!token, username, storedRole, isTrusted });

      if (token && username && isTrusted === 'true') {
        setUser({ token, username, role: storedRole });
      }
      if (storedRole) setRoleState(storedRole);
      if (admitted === 'true') setParentAdmitted(true);
    } catch (e) {
      console.error('Failed to restore session', e);
    }
  };

  useEffect(() => {
    restoreSession();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        verify2FA,
        biometricLogin,
        logout,
        pending2FA,
        role,
        setRole,
        parentAdmitted,
        completeParentAdmission,
        resetRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};