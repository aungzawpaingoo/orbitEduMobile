import React, { useContext } from 'react'
import { View, StyleSheet, StatusBar } from 'react-native'
import { Text, Button } from 'react-native-paper'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { AuthContext } from '../../context/AuthContext'
import { SafeAreaView } from 'react-native-safe-area-context'

const PRIMARY = '#bfcc25'
const TEXT_PRIMARY = '#111'
const TEXT_SECONDARY = '#666'
const TEXT_MUTED = '#999'

export default function StaffRoleSetup({ navigation }) {
  const { role, setRole } = useContext(AuthContext)

  const roleLabel = role === 'teacher' ? 'Teacher' : 'Clerk'

  const roleInfo =
    role === 'teacher'
      ? [
          'Manage your assigned classes',
          'Record attendance and performance',
          'Stay updated with school announcements',
        ]
      : [
          'Process admissions and registrations',
          'Manage student and fee records',
          'Support daily administrative operations',
        ]

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Accent bar */}
              <StatusBar backgroundColor="#bfcc25" barStyle="light-content"></StatusBar>
      
      <View style={styles.accent} />

      <View style={styles.content}>
        {/* MAIN CONTENT */}
        <View>
          <Text style={styles.greeting}>Welcome to OrbitEdu</Text>
          <Text style={styles.role}>{roleLabel}</Text>
          <Text style={styles.subGreeting}>Your workspace is ready.</Text>

          <View style={styles.section}>
            <Text style={styles.description}>
              You’re signing in as a{' '}
              <Text style={styles.emphasis}>{roleLabel}</Text>. This role defines
              the tools and access available to you.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>You can</Text>

            {roleInfo.map((item, index) => (
              <View key={index} style={styles.listItem}>
                <View style={styles.bullet} />
                <Text style={styles.listText}>{item}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.note}>
            If this isn’t correct, you can change your role before continuing.
          </Text>
        </View>

        {/* FOOTER (anchored) */}
        <View style={styles.footer}>
          <Button
            mode="text"
            textColor={TEXT_PRIMARY}
            onPress={() => setRole(null)}
          >
            Change role
          </Button>

          <Button
            mode="contained"
            buttonColor={PRIMARY}
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Login')}
          >
            Continue
          </Button>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  accent: {
    height: 4,
    backgroundColor: PRIMARY,
  },

  content: {
    flex: 1,
    paddingHorizontal: wp('8%'),
    justifyContent: 'space-between',
  },

  greeting: {
    fontSize: wp('7.5%'),
    fontWeight: '800',
    color: TEXT_PRIMARY,
    marginTop: 24,
  },

  role: {
    fontSize: wp('9.5%'),
    fontWeight: '900',
    color: PRIMARY,
    marginTop: 6,
  },

  subGreeting: {
    fontSize: wp('4%'),
    color: TEXT_MUTED,
    marginTop: 12,
  },

  section: {
    marginTop: 28,
  },

  sectionTitle: {
    fontSize: wp('4.4%'),
    fontWeight: '600',
    marginBottom: 16,
    color: TEXT_PRIMARY,
  },

  description: {
    fontSize: wp('3.9%'),
    color: TEXT_SECONDARY,
    lineHeight: 22,
  },

  emphasis: {
    fontWeight: '700',
    color: TEXT_PRIMARY,
  },

  listItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },

  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: PRIMARY,
    marginTop: 8,
    marginRight: 12,
  },

  listText: {
    flex: 1,
    fontSize: wp('3.8%'),
    color: TEXT_SECONDARY,
    lineHeight: 22,
  },

  note: {
    marginTop: 20,
    fontSize: wp('3.5%'),
    color: TEXT_MUTED,
  },

  primaryButton: { borderRadius: 4, paddingHorizontal: wp('6%'), }, primaryButtonContent: { height: hp('6%'), },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
})
