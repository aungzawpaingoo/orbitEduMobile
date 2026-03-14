import { useNavigation } from '@react-navigation/native'
import React, { useEffect, useState } from 'react'
import { StyleSheet, View, Animated, Vibration, ScrollView } from 'react-native'
import { Text, Card, Button } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen'

const PRIMARY_COLOR = '#bfcc25'

const ParentQueue = () => {
  const navigate = useNavigation()
  const [queueNumber] = useState('A-017')
  const [currentServing, setCurrentServing] = useState('A-015')
  const [progress] = useState(new Animated.Value(0))

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 5000,
      useNativeDriver: false,
    }).start()

    const timer = setTimeout(() => {
      if (queueNumber === 'A-017') {
        Vibration.vibrate(1000)
        setCurrentServing(queueNumber)
      }
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  })

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.successText}>
              Admission Submitted Successfully
            </Text>
            <View style={styles.queueTitleRow}>
              <Text style={styles.title}>Your Queue Number</Text>
              <Text style={styles.queueNumberInline}>{queueNumber}</Text>
            </View>
          </View>

          <Card mode="outlined" style={styles.queueCard}>
            <Card.Content style={styles.queueContent}>
              <Text style={styles.queueLabel}>Current Serving</Text>
              <Text style={styles.currentServing}>{currentServing}</Text>

              <View style={styles.progressBackground}>
                <Animated.View
                  style={[styles.progressFill, { width: progressWidth }]}
                />
              </View>

              <Text style={styles.queueDate}>Today • 4 Jan 2026</Text>
            </Card.Content>
          </Card>

          <Card mode="outlined" style={styles.infoCard}>
            <Card.Content>
              <Text style={styles.cardTitle}>What to do next</Text>
              <Text style={styles.infoText}>
                • Please wait until your queue number is called.
              </Text>
              <Text style={styles.infoText}>
                • Proceed to the school admission counter.
              </Text>
              <Text style={styles.infoText}>
                • Bring required documents for verification.
              </Text>
              <Text style={styles.infoText}>
                • Fees will be paid per student at the counter.
              </Text>
            </Card.Content>
          </Card>

          <Button
            mode="contained"
            style={styles.waitButton}
            contentStyle={styles.waitButtonContent}
            labelStyle={styles.waitButtonLabel}
            onPress={() => navigate.navigate('ParentAdmissionSuccess')}
          >
            Finish Admission
          </Button>

          <Text style={styles.helperText}>
            You will receive your login credentials after completing the process
            at the counter.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default ParentQueue

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContent: {
    paddingBottom: hp('3%'),
  },
  container: {
    flex: 1,
    paddingHorizontal: wp('3%'),
  },
  header: {
    marginTop: hp('3%'),
    marginBottom: hp('4%'),
  },
  successText: {
    fontSize: wp('3.5%'),
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginBottom: hp('1%'),
  },
  queueTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: wp('5.5%'),
    fontWeight: '700',
    color: '#000000',
  },
  queueNumberInline: {
    fontSize: wp('5.5%'),
    fontWeight: '700',
    color: PRIMARY_COLOR,
    marginLeft: wp('2%'),
  },
  queueCard: {
    borderRadius: wp('3%'),
    borderColor: PRIMARY_COLOR,
    backgroundColor: '#ffffff',
    marginBottom: hp('3%'),
  },
  queueContent: {
    alignItems: 'center',
    paddingVertical: hp('4%'),
    width: '100%',
  },
  queueLabel: {
    fontSize: wp('3.2%'),
    letterSpacing: 1.5,
    color: '#666666',
    marginBottom: hp('0.8%'),
  },
  currentServing: {
    fontSize: wp('12%'),
    fontWeight: '700',
    color: '#000000',
    marginBottom: hp('1.5%'),
  },
  progressBackground: {
    height: hp('1%'),
    width: '80%',
    backgroundColor: '#e0e0e0',
    borderRadius: hp('0.5%'),
    marginBottom: hp('1%'),
  },
  progressFill: {
    height: '100%',
    backgroundColor: PRIMARY_COLOR,
    borderRadius: hp('0.5%'),
  },
  queueDate: {
    fontSize: wp('3.2%'),
    color: '#777777',
    marginTop: hp('1%'),
  },
  infoCard: {
    borderRadius: wp('2.5%'),
    borderColor: '#e6e6e6',
    backgroundColor: '#ffffff',
    marginBottom: hp('3%'),
  },
  cardTitle: {
    fontSize: wp('4.2%'),
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: hp('1.5%'),
  },
  infoText: {
    fontSize: wp('3.6%'),
    color: '#444444',
    marginBottom: hp('1.2%'),
  },
  waitButton: {
    borderRadius: wp('1%'),
    backgroundColor: PRIMARY_COLOR,
  },
  waitButtonContent: {
    height: hp('6.5%'),
  },
  waitButtonLabel: {
    fontSize: wp('3.8%'),
    fontWeight: '600',
    color: 'white',
  },
  helperText: {
    fontSize: wp('3.2%'),
    color: 'black',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: hp('2%'),
    paddingHorizontal: wp('4%'),
  },
})
