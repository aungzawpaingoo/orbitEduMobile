// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// import ParentDashboard from '../screens/Parent/ParentDashboard';
// import ParentFees from '../screens/Parent/ParentFees';
// import ParentProfile from '../screens/Parent/ParentProfile';
// import ParentAttendance from '../screens/Parent/ParentAttendance';
// import ParentLeave from '../screens/Parent/ParentLeave';

// const Tab = createBottomTabNavigator();

// const ParentBottomTabs = () => (
//   <Tab.Navigator screenOptions={{ headerShown: true }}>
//     <Tab.Screen name="ParentDashboard" component={ParentDashboard}  options={{ headerShown: false, headerTitle: 'Leave History', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white' }}  />
//     <Tab.Screen name="ParentAttendance" component={ParentAttendance} options={{ headerShown: false, headerTitle: 'Leave History', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white' }}  />
//     <Tab.Screen name="ParentLeave" component={ParentLeave} options={{ headerShown: false, headerTitle: 'Leave History', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white' }}  />
//     <Tab.Screen name="ParentFees" component={ParentFees} options={{ headerShown: false, headerTitle: 'Leave History', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white' }}  />
//     <Tab.Screen name="ParentProfile" component={ParentProfile} options={{ headerShown: false, headerTitle: 'Leave History', headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor: 'white' }}  />
    
//   </Tab.Navigator>
// );

// export default ParentBottomTabs;



import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import ParentDashboard from '../screens/Parent/ParentDashboard';
import ParentFees from '../screens/Parent/ParentFees';
import ParentProfile from '../screens/Parent/ParentProfile';
import ParentAttendance from '../screens/Parent/ParentAttendance';
import ParentLeave from '../screens/Parent/ParentLeave';
import ParentAnnouncment from '../screens/Parent/ParentAnnouncment';

const Tab = createBottomTabNavigator();

const ParentBottomTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: true,
      tabBarActiveTintColor: '#bfcc25',
      tabBarInactiveTintColor: 'gray',
      headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor:'white',
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;

        if (route.name === 'ParentDashboard') {
          iconName = focused ? 'home' : 'home-outline';
        } else if (route.name === 'ParentAttendance') {
          iconName = focused ? 'calendar' : 'calendar-outline';
        } else if (route.name === 'ParentLeave') {
          iconName = focused ? 'exit' : 'exit-outline';
        } else if (route.name === 'ParentFees') {
          iconName = focused ? 'cash' : 'cash-outline';
        } else if (route.name === 'ParentAnnouncment') {
          iconName = focused ? 'newspaper' : 'newspaper-outline';
        }

        return <Ionicons name={iconName} size={size} color={color} />;
      },
    })}
  >
    <Tab.Screen 
      name="ParentDashboard"
      component={ParentDashboard}  
      options={{ headerShown: false, title: 'Dashboard' }}  
    />
    <Tab.Screen 
      name="ParentAttendance" 
      component={ParentAttendance} 
      options={{ headerShown: true, title: 'Attendance' }}  
    />
    <Tab.Screen 
      name="ParentLeave" 
      component={ParentLeave} 
      options={{ headerShown: true, title: 'Leave' }}  
    />
    <Tab.Screen 
      name="ParentFees" 
      component={ParentFees} 
      options={{ headerShown: true, title: 'Fees' }}  
    />
    <Tab.Screen 
      name="ParentAnnouncment" 
      component={ParentAnnouncment} 
      options={{ headerShown: true, title: 'Notices' }}  
    />
  </Tab.Navigator>
);

export default ParentBottomTabs;