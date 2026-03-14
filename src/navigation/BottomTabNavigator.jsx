import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardScreen from '../screens/DashboardScreen';
import AttendanceScreen from '../screens/AttendanceScreen';
import LeaveScreen from '../screens/LeaveScreen';
import AnnouncementsScreen from '../screens/AnnouncementsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { Ionicons } from '@expo/vector-icons';
import CalendarScreen from '../screens/CalendarScreen';


const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
    >
      <Tab.Screen
        name="Home"
        component={DashboardScreen}
        options={{
          headerShown: false,
          tabBarActiveTintColor: '#bfcc25',
          headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor:'white',
          tabBarIcon: ({ color, size }) => (
            <Ionicons  name="home-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Attendance"
        component={AttendanceScreen}
        options={{
          tabBarActiveTintColor: '#bfcc25',
          headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor:'white',
          tabBarIcon: ({ color, size }) => (
            <Ionicons  name="checkmark-done-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Leave"
        component={LeaveScreen}
        options={{
          tabBarActiveTintColor: '#bfcc25',
          headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor:'white',
          tabBarIcon: ({ color, size }) => (
            <Ionicons  name="calendar-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Announcements"
        component={AnnouncementsScreen}
        options={{
          tabBarActiveTintColor: '#bfcc25',
          headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor:'white',
          tabBarIcon: ({ color, size }) => (
            <Ionicons  name="megaphone-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarActiveTintColor: '#bfcc25',
          headerStyle: { backgroundColor: '#bfcc25' }, headerTintColor:'white',
          tabBarIcon: ({ color, size }) => (
            <Ionicons  name="person-outline" color={color} size={size} />
          ),
        }}
      />
      
    </Tab.Navigator>
  );
}
