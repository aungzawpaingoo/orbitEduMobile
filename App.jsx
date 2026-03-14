import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './src/screens/LoginScreen';
import { AuthProvider, AuthContext } from './src/context/AuthContext';
import { Provider as PaperProvider } from 'react-native-paper';
import BottomTabNavigator from './src/navigation/BottomTabNavigator';
import { StatusBar } from 'react-native';
import EditProfileScreen from './src/screens/EditProfileScreen';
import AnnouncementDetails from './src/screens/AnnouncementDetails';
import AttendanceLogs from './src/screens/Subscreens/AttendanceLogs';
import MyClass from './src/screens/Subscreens/Myclass';
import Policies from './src/screens/Subscreens/Policies';
import SalaryAccount from './src/screens/Subscreens/SalaryAccount';
import StudentDetails from './src/screens/Subscreens/StudentDetails';
import JobActivities from './src/screens/Subscreens/JobActivities';
import StudentList from './src/screens/Subscreens/StudentList';
import LeaveForm from './src/screens/Subscreens/LeaveForm';
import LeaveHistory from './src/screens/Subscreens/LeaveHistory';
import FeesCollection from './src/screens/Subscreens/FeesCollection';
import Feespaymentoption from './src/screens/Subscreens/Feespaymentoption';
import Cashpayment from './src/screens/Subscreens/Cashpayment';
import Onlinepayment from './src/screens/Subscreens/Onlinepayment';
import ExamReportCard from './src/screens/Subscreens/ExamReportCard.jsx';
import ContactList from './src/screens/Subscreens/ContactList.jsx';
import ClassSchedule from './src/screens/Subscreens/ClassSchedule.jsx';

import ParentContact from './src/screens/Parent/ParentContact';
import ParentDashboard from './src/screens/Parent/ParentDashboard';
import ParentFees from './src/screens/Parent/ParentFees';
import ParentOnboarding from './src/screens/Parent/ParentOnboarding';
import ParentProfile from './src/screens/Parent/ParentProfile';
import ParentReport from './src/screens/Parent/ParentAttendance.jsx';
import SchoolAdmission from './src/screens/Parent/SchoolAdmission';
import Chooserole from './src/screens/Chooserole';

import SandboxScreen from './src/screens/SandboxScreen';
import ParentReviewandSubmit from './src/screens/Parent/ParentReviewandSubmit';
import ParentQueue from './src/screens/Parent/ParentQueue';
import ParentDashboardAfterAdmission from './src/screens/Parent/ParentDashboardAfterAdmission';
import ParentAdmissionFailure from './src/screens/Parent/ParentAdmissionFailure';
import ParentAdmissionSuccess from './src/screens/Parent/ParentAdmissionSuccess.jsx';
import ParentMyTurn from './src/screens/Parent/ParentMyturn';
import ParentBottomTabs from './src/navigation/ParentBottomTabs';
import ParentChooseSchool from './src/screens/Parent/ParentChooseSchool.jsx';
import StaffRoleSetup from './src/screens/Subscreens/StaffRoleSetup.jsx';
import PaymentScreen from './src/screens/Subscreens/PaymentScreen.jsx';




const Stack = createNativeStackNavigator();

function MainNavigator() {
  const { user, role, parentAdmitted } = useContext(AuthContext);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>

      {/* 1️⃣ CHOOSE ROLE (FIRST SCREEN) */}
      {!role && <Stack.Screen name="Chooserole" component={Chooserole} />}

      {/* 2️⃣ PARENT ADMISSION */}
      {role === 'parent' && !parentAdmitted && (
        <>
          <Stack.Screen name="ParentChooseSchool" component={ParentChooseSchool} />
          <Stack.Screen name="SchoolAdmission" component={SchoolAdmission} />
          <Stack.Screen name="ParentQueue" component={ParentQueue} />
          <Stack.Screen name="ParentAdmissionSuccess" component={ParentAdmissionSuccess} />
          <Stack.Screen name="ParentMyTurn" component={ParentMyTurn} />
          <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
        </>
      )}

      {/* 3️⃣ PARENT LOGIN (after admission) */}
      {role === 'parent' && parentAdmitted && !user && (
        <Stack.Screen name="Login" component={LoginScreen} />
      )}

      {/* 4️⃣ STAFF FLOW */}
      {(role === 'teacher' || role === 'clerk') && !user && (
        <>
          <Stack.Screen name="StaffRoleSetup" component={StaffRoleSetup} />
          <Stack.Screen name="Login" component={LoginScreen} />
        </>
      )}

      {/* 5️⃣ AFTER LOGIN */}
      {user && role === 'parent' && (
        <Stack.Screen name="ParentTabs" component={ParentBottomTabs} />
      )}
      {user && (role === 'teacher' || role === 'clerk') && (
        <Stack.Screen name="StaffTabs" component={BottomTabNavigator} />
      )}


      {/* 6️⃣ COMMON STACK SCREENS */}
      {user && (
        <>
          <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="AnnouncementDetails" component={AnnouncementDetails} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="AttendanceLogs" component={AttendanceLogs} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="ExamReport" component={ExamReportCard} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="ContactList" component={ContactList} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="ClassSchedule" component={ClassSchedule} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="MyClass" component={MyClass} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="Policies" component={Policies} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="SalaryAccount" component={SalaryAccount} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="StudentDetails" component={StudentDetails} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="JobActivities" component={JobActivities} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="StudentList" component={StudentList} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="LeaveForm" component={LeaveForm} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="LeaveHistory" component={LeaveHistory} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="FeesCollection" component={FeesCollection} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="Feespaymentoption" component={Feespaymentoption} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="Cashpayment" component={Cashpayment} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="Onlinepayment" component={Onlinepayment} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
          <Stack.Screen name="SandboxScreen" component={SandboxScreen} options={{ headerShown: true, tabBarActiveTintColor: '#bfcc25', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white', }} />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <PaperProvider>
        <NavigationContainer>
          <MainNavigator />
        </NavigationContainer>
      </PaperProvider>
    </AuthProvider>
  );
}

