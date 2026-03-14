import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

const SandboxScreen = () => {
  const navigation = useNavigation()

  const screens = [
    { name: 'ParentContact', title: 'Parent Contact' },
    { name: 'ParentDashboard', title: 'Parent Dashboard' },
    { name: 'ParentFees', title: 'Parent Fees' },
    { name: 'ParentOnboarding', title: 'Parent Onboarding' },
    { name: 'ParentProfile', title: 'Parent Profile' },
    { name: 'ParentReport', title: 'Parent Report' },
    { name: 'SchoolAdmission', title: 'School Admission' },
    { name: 'Chooserole', title: 'Choose Role' },
    { name: 'ParentReviewandSubmit', title: 'ParentReviewandSubmit' },
    { name: 'ParentQueue', title: 'ParentQueue' },
    { name: 'ParentDashboardAfterAdmission', title: 'ParentDashboardAfterAdmission' },
    { name: 'ParentMyTurn', title: 'ParentMyTurn' },
    { name: 'ParentAdmissionSuccess', title: 'ParentAdmissionSuccess' },
    { name: 'ParentAdmissionFailure', title: 'ParentAdmissionFailure' },

    

  ]

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Sandbox Screen - Navigation</Text>
      {screens.map((screen, index) => (
        <TouchableOpacity
          key={index}
          style={styles.button}
          onPress={() => navigation.navigate(screen.name)}
        >
          <Text style={styles.buttonText}>Navigate to {screen.title}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  )
}

export default SandboxScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  button: {
    backgroundColor: '#bfcc25',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
})