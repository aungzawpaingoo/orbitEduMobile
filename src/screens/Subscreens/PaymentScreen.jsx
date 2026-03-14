import React, { useState } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, ScrollView, 
  Alert, Linking, Clipboard, StyleSheet 
} from 'react-native';
import Constants from 'expo-constants';

const BANK_APPS = [
  { id: 1, name: 'KBZ Pay', number: '09251234567', deepLink: 'kbzpay://pay' },
  { id: 2, name: 'AYA Pay', number: '09761234567', deepLink: 'ayapay://send' },
  { id: 3, name: 'WavePay', number: '09771234567', deepLink: 'wavemoney://transfer' },
];

export default function PaymentPOC() {
  const [selectedBank, setSelectedBank] = useState(BANK_APPS[0]);
  const [amount, setAmount] = useState('25000');
  const [studentId, setStudentId] = useState('STU-001');

  // Check if we're in Expo Go or Development Build
  const isExpoGo = Constants.appOwnership === 'expo';
  
  // Generate payment reference
  const paymentRef = `SCHOOL-${studentId}-${Date.now().toString().slice(-4)}`;

  // Copy payment details
  const copyDetails = () => {
    const details = `Send to: ${selectedBank.number}\nAmount: ${amount} MMK\nRef: ${paymentRef}`;
    Clipboard.setString(details);
    Alert.alert('📋 Copied!', 'Details copied to clipboard');
  };

  // Try to open banking app
  const openBankApp = async () => {
    // Always copy details first
    copyDetails();
    
    if (isExpoGo) {
      // Expo Go - can't open apps
      Alert.alert(
        '🚫 Expo Go Restriction',
        'Cannot open other apps from Expo Go.\n\n✅ IN DEVELOPMENT BUILD: App opens automatically!\n\nFor now:\n1. Manually open ' + selectedBank.name + '\n2. Paste copied details',
        [{ text: 'OK' }]
      );
      return;
    }

    // Development Build - try to open app
    try {
      const supported = await Linking.canOpenURL(selectedBank.deepLink);
      
      if (supported) {
        await Linking.openURL(selectedBank.deepLink);
        Alert.alert('✅ Opening...', `${selectedBank.name} should launch!`);
      } else {
        Alert.alert(
          '⚠️ App Not Found',
          `${selectedBank.name} might not be installed.\n\nManual steps:\n1. Open ${selectedBank.name}\n2. Send to: ${selectedBank.number}\n3. Amount: ${amount} MMK`,
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Could not open app: ' + error.message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Mode Indicator */}
      <View style={[styles.modeBadge, isExpoGo ? styles.expoMode : styles.devMode]}>
        <Text style={styles.modeText}>
          {isExpoGo ? '🚫 Expo Go Mode' : '✅ Development Build'}
        </Text>
        <Text style={styles.modeSubtext}>
          {isExpoGo ? 'Deep links disabled' : 'Deep links WORKING!'}
        </Text>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>💰 Fee Payment POC</Text>
        <Text style={styles.subtitle}>Test deep links in development build</Text>
      </View>

      {/* Bank Selection */}
      <View style={styles.card}>
        <Text style={styles.label}>Select Bank App:</Text>
        <View style={styles.bankList}>
          {BANK_APPS.map((bank) => (
            <TouchableOpacity
              key={bank.id}
              style={[
                styles.bankButton,
                selectedBank.id === bank.id && styles.selectedBank
              ]}
              onPress={() => setSelectedBank(bank)}
            >
              <Text style={[
                styles.bankText,
                selectedBank.id === bank.id && styles.selectedBankText
              ]}>
                {bank.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Payment Details */}
      <View style={styles.card}>
        <Text style={styles.label}>Amount (MMK)</Text>
        <TextInput
          style={styles.input}
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          placeholder="25000"
        />
        
        <Text style={styles.label}>Student ID</Text>
        <TextInput
          style={styles.input}
          value={studentId}
          onChangeText={setStudentId}
          placeholder="STU-001"
        />
        
        <View style={styles.detailsBox}>
          <Text style={styles.detailsTitle}>Send payment to:</Text>
          <Text style={styles.accountNumber}>{selectedBank.number}</Text>
          <Text style={styles.detail}>Amount: {amount} MMK</Text>
          <Text style={styles.detail}>Reference: {paymentRef}</Text>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.card}>
        <TouchableOpacity style={styles.primaryButton} onPress={openBankApp}>
          <Text style={styles.primaryButtonText}>
            {isExpoGo ? '📋 Copy & Open Manually' : '🚀 Open ' + selectedBank.name}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.secondaryButton} onPress={copyDetails}>
          <Text style={styles.secondaryButtonText}>Copy Details Only</Text>
        </TouchableOpacity>
        
        {/* Build Instructions */}
        {isExpoGo && (
          <View style={styles.buildCard}>
            <Text style={styles.buildTitle}>🛠️ To Test Deep Links:</Text>
            <Text style={styles.buildStep}>1. Run in terminal:</Text>
            <Text style={styles.buildCode}>eas build --profile development --platform android</Text>
            <Text style={styles.buildStep}>2. Install APK on phone</Text>
            <Text style={styles.buildStep}>3. Open Your App (not Expo Go)</Text>
            <Text style={styles.buildStep}>4. Deep links will work! 🎉</Text>
          </View>
        )}
      </View>

      {/* Status */}
      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>Current Status:</Text>
        <Text style={styles.statusText}>
          • Mode: {isExpoGo ? 'Expo Go' : 'Development Build'}{'\n'}
          • Deep Links: {isExpoGo ? '❌ Disabled' : '✅ Enabled'}{'\n'}
          • Selected: {selectedBank.name}{'\n'}
          • Amount: {amount} MMK
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 16,
  },
  modeBadge: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    alignItems: 'center',
  },
  expoMode: {
    backgroundColor: '#fff3cd',
    borderWidth: 1,
    borderColor: '#ffeaa7',
  },
  devMode: {
    backgroundColor: '#d1ecf1',
    borderWidth: 1,
    borderColor: '#bee5eb',
  },
  modeText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  modeSubtext: {
    fontSize: 12,
    marginTop: 2,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    marginTop: 4,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  label: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 8,
    fontWeight: '500',
  },
  bankList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  bankButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#e9ecef',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedBank: {
    backgroundColor: '#007bff',
    borderColor: '#0056b3',
  },
  bankText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
  },
  selectedBankText: {
    color: 'white',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  detailsBox: {
    backgroundColor: '#e8f4fd',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#b6e0fe',
    marginTop: 8,
  },
  detailsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0056b3',
    marginBottom: 8,
  },
  accountNumber: {
    fontSize: 20,
    fontFamily: 'monospace',
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 4,
  },
  detail: {
    fontSize: 14,
    color: '#495057',
    marginTop: 2,
  },
  primaryButton: {
    backgroundColor: '#28a745',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#6c757d',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  secondaryButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  buildCard: {
    backgroundColor: '#fff8e1',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ffecb3',
  },
  buildTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff8f00',
    marginBottom: 8,
  },
  buildStep: {
    fontSize: 14,
    color: '#ff8f00',
    marginTop: 4,
  },
  buildCode: {
    fontFamily: 'monospace',
    backgroundColor: '#2d3436',
    color: '#dfe6e9',
    padding: 8,
    borderRadius: 4,
    marginVertical: 4,
  },
  statusCard: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#495057',
    marginBottom: 8,
  },
  statusText: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 20,
  },
});