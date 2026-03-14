import React, { useState, useContext } from 'react';
import { StyleSheet, View, Image, StatusBar } from 'react-native';
import { Text, Button, Card } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../context/AuthContext';

const PRIMARY_COLOR = '#bfcc25';

const Chooserole = () => {
  const [selectedRole, setSelectedRole] = useState(null);
  const navigation = useNavigation();
  const { setRole } = useContext(AuthContext);

  const roles = [
    { key: 'parent', label: 'Parent / Guardian', description: 'School admission & student progress' },
    { key: 'teacher', label: 'Teacher', description: 'Classes & academic records' },
    { key: 'clerk', label: 'Clerk', description: 'Administrative processing' },
  ];

  // const handleContinue = async () => {
  //   if (!selectedRole) return;

  //   await setRole(selectedRole);

  //   if (selectedRole === 'parent') {
  //     navigation.navigate('ParentChooseSchool');
  //   } else {
  //     navigation.navigate('StaffRoleSetup');
  //   }
  // };

  const handleContinue = async () => {
  if (!selectedRole) return;
  await setRole(selectedRole);
  // navigator will handle the next screen based on role
};


  return (
    <View style={styles.container}>

                    <StatusBar backgroundColor="#bfcc25" barStyle="light-content"></StatusBar>
      
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../../assets/Logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Welcome</Text>
        <Text style={styles.subtitle}>
          Continue by choosing your role
        </Text>
      </View>

      {/* Role Selection */}
      <View style={styles.rolesContainer}>
        {roles.map(role => (
          <Card
            key={role.key}
            mode="outlined"
            style={[
              styles.card,
              selectedRole === role.key && styles.cardSelected,
            ]}
            onPress={() => setSelectedRole(role.key)}
          >
            <Card.Content>
              <Text style={styles.cardTitle}>{role.label}</Text>
              <Text style={styles.cardDescription}>{role.description}</Text>
            </Card.Content>
          </Card>
        ))}
      </View>

      {/* Continue Button */}
      <Button
        mode="contained"
        disabled={!selectedRole}
        style={styles.continueButton}
        contentStyle={styles.continueButtonContent}
        labelStyle={styles.continueButtonLabel}
        onPress={handleContinue}
      >
        Continue
      </Button>
    </View>
  );
};

export default Chooserole;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 30
  },

  logoContainer: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 24,
  },

  logo: {
    width: 150,
    height: 150,
  },

  header: {
    alignItems: 'center',
    marginBottom: 36,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
  },

  rolesContainer: {
    flex: 1,
    gap: 16,
  },

  card: {
    borderRadius: 5,
    borderColor: '#e6e6e6',
    backgroundColor: '#ffffff',
  },

  cardSelected: {
    borderColor: PRIMARY_COLOR,
    backgroundColor: '#fbfce8',
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },

  cardDescription: {
    fontSize: 13,
    color: '#666666',
  },

  continueButton: {
    borderRadius: 5,
    marginBottom: 30,
    backgroundColor: PRIMARY_COLOR,
  },

  continueButtonContent: {
    height: 52,
  },

  continueButtonLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: 'white',
  },
});
