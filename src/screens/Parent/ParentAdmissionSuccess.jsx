import { useNavigation } from '@react-navigation/native';
import React, { useContext, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { AuthContext } from '../../context/AuthContext';
import { Text, Card, Button, TextInput, Dialog, Portal, IconButton } from 'react-native-paper';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const PRIMARY_COLOR = '#bfcc25';

const ParentAdmissionSuccess = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const { completeParentAdmission } = useContext(AuthContext);


  const navigation = useNavigation();

  const username = 'parent_1023';

  const handleSetPassword = () => {
    if (!password || !confirmPassword) {
    Alert.alert('Error', 'Please fill in both password fields.');
    return;
  }

    if (password !== confirmPassword) {
          Alert.alert('Error', 'Passwords do not match. Please try again.');
    return;
  }


    setVisible(true);
  };

 const hideDialog = async () => {
  setVisible(false);

  console.log('Dialog dismissed, completing parent admission...');
  
  // Mark parent as admitted
  await completeParentAdmission();
  console.log('Parent admission completed!');

  // Reset navigation to Login screen
  navigation.reset({
    index: 0,
    routes: [{ name: 'Login' }],
  });

  console.log('Navigation reset to Login done');
};


  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.successText}>Admission Completed</Text>
        <Text style={styles.title}>Welcome to Our School</Text>
      </View>

      {/* Credentials Card */}
      <Card mode="outlined" style={styles.successCard}>
        <Card.Content>
          <Text style={styles.cardTitle}>Login Credentials</Text>

          <View style={styles.credentialRow}>
            <Text style={styles.label}>Username</Text>
            <Text style={styles.value}>{username}</Text>
          </View>

          <View style={styles.credentialRow}>
            <Text style={styles.label}>Set Your Password</Text>
            <TextInput
              mode="outlined"
              secureTextEntry
              keyboardType='numeric'
              placeholder="Enter new password"
              value={password}
              onChangeText={setPassword}
              style={styles.input}
              activeOutlineColor={PRIMARY_COLOR}
            />
          </View>

          <View style={styles.credentialRow}>
            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              mode="outlined"
              secureTextEntry
              keyboardType='numeric'
              placeholder="Confirm new password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              style={styles.input}
              activeOutlineColor={PRIMARY_COLOR}
            />
          </View>

          <Text style={styles.noteText}>
            Make sure your password is strong and at least 8 characters.
          </Text>
        </Card.Content>
      </Card>

      {/* CTA Button */}
      <Button
        mode="contained"
        style={styles.loginButton}
        contentStyle={styles.loginButtonContent}
        labelStyle={styles.loginButtonLabel}
        onPress={handleSetPassword}
      >
        Set Password & Go to Login
      </Button>

      {/* Security Note */}
      <Text style={styles.securityText}>
        Keep your credentials secure. Do not share them with others.
      </Text>

      {/* Paper Dialog */}
      <Portal>
        <Dialog visible={visible} onDismiss={hideDialog} style={styles.dialog}>
          <Dialog.Content style={styles.dialogContent}>
            <IconButton
              icon="check-circle-outline"
              size={wp('15%')}
              iconColor={PRIMARY_COLOR}
              style={{ alignSelf: 'center' }}
            />
            <Text style={styles.dialogTitle}>Success!</Text>
            <Text style={styles.dialogMessage}>
              Your password has been set successfully.
            </Text>
          </Dialog.Content>
          <Dialog.Actions style={{ justifyContent: 'center' }}>
            <Button
              mode="contained"
              buttonColor={PRIMARY_COLOR}
              style={styles.dialogButton}
              onPress={hideDialog}
            >
              OK
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
};

export default ParentAdmissionSuccess;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: wp('6%'),
    paddingTop: hp('8%'),
  },

  header: {
    marginBottom: hp('3%'),
  },

  successText: {
    fontSize: wp('4%'),
    color: PRIMARY_COLOR,
    fontWeight: '600',
    marginBottom: hp('0.5%'),
  },

  title: {
    fontSize: wp('6%'),
    fontWeight: '700',
    color: '#000000',
  },

  successCard: {
    borderRadius: wp('3%'),
    borderColor: PRIMARY_COLOR,
    backgroundColor: '#ffffff',
    marginBottom: hp('4%'),
  },

  cardTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
    color: '#000000',
    marginBottom: hp('2%'),
  },

  credentialRow: {
    marginBottom: hp('2%'),
  },

  label: {
    fontSize: wp('3.5%'),
    color: '#777777',
    marginBottom: hp('0.5%'),
  },

  value: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: '#000000',
  },

  input: {
    backgroundColor: '#ffffff',
    height: hp('6.5%'),
  },

  noteText: {
    fontSize: wp('3%'),
    color: '#666666',
    marginTop: hp('1%'),
  },

  loginButton: {
    borderRadius: 4,
    backgroundColor: PRIMARY_COLOR,
  },

  loginButtonContent: {
    height: hp('6.5%'),
  },

  loginButtonLabel: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: 'white',
  },

  securityText: {
    fontSize: wp('3%'),
    color: '#777777',
    textAlign: 'center',
    marginTop: hp('2%'),
  },

  dialog: {
    borderRadius: 6,
    backgroundColor:'white'
  },

  dialogContent: {
    alignItems: 'center',
  },

  dialogTitle: {
    fontSize: wp('5%'),
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: hp('1.5%'),
  },

  dialogMessage: {
    fontSize: wp('4%'),
    textAlign: 'center',
    color: '#555555',
    marginBottom: hp('2%'),
  },

  dialogButton: {
    width: wp('40%'),
    borderRadius:4,
  },
});
