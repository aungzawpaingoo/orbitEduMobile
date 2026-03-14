import React from 'react'
import { View, ScrollView, StyleSheet } from 'react-native'
import { Text } from 'react-native-paper'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'

const JobActivities = () => {
  const dummyData = [
    {
      id: 1,
      role: 'Math Teacher',
      school: 'Sunrise High School',
      startDate: 'Jan 2015',
      endDate: 'Dec 2016',
      description: 'Taught mathematics for grades 9-12, organized annual math competitions, guided students in projects.'
    },
    {
      id: 2,
      role: 'Science Teacher',
      school: 'Sunrise High School',
      startDate: 'Jan 2017',
      endDate: 'Dec 2018',
      description: 'Handled physics and chemistry classes, developed lab experiments, participated in curriculum development.'
    },
    {
      id: 3,
      role: 'Senior Science Teacher',
      school: 'Sunrise High School',
      startDate: 'Jan 2019',
      endDate: 'Dec 2020',
      description: 'Mentored new teachers, organized science fairs, led special projects for students.'
    },
    {
      id: 4,
      role: 'Head of Department - Science',
      school: 'Sunrise High School',
      startDate: 'Jan 2021',
      endDate: 'Dec 2022',
      description: 'Leading the science department, mentoring new teachers, implementing innovative teaching methods.'
    },
    {
      id: 5,
      role: 'Assistant Principal',
      school: 'Sunrise High School',
      startDate: 'Jan 2023',
      endDate: 'Present',
      description: 'Overseeing academic programs, coordinating teachers, managing school operations, and student affairs.'
    }
  ]

  return (
    <ScrollView 
  style={styles.container}
  contentContainerStyle={styles.scrollContent}
>
  {dummyData.map((item, index) => (
    <View key={item.id} style={styles.milestoneContainer}>
      <View style={styles.timeline}>
        {index !== dummyData.length - 1 && <View style={styles.line} />}
        <View style={styles.dot}>
          <View style={styles.innerDot} />
        </View>
      </View>
      <View style={styles.content}>
        <Text style={styles.role}>{item.role}</Text>
        <Text style={styles.school}>{item.school} | {item.startDate} - {item.endDate}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  ))}
</ScrollView>

  )
}

export default JobActivities

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: wp('5%'),
  },
  scrollContent: {
    paddingTop: hp('3%'),   // more space at the top
    paddingBottom: hp('6%'), // more space at the bottom
  },
  milestoneContainer: {
    flexDirection: 'row',
    marginBottom: hp('4%')
  },
  timeline: {
    width: wp('10%'),
    alignItems: 'center',
    position: 'relative'
  },
  dot: {
    width: wp('5%'),
    height: wp('5%'),
    borderRadius: wp('2.5%'),
    backgroundColor: '#bfcc25',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1
  },
  innerDot: {
    width: wp('2.5%'),
    height: wp('2.5%'),
    borderRadius: wp('1.25%'),
    backgroundColor: 'white'
  },
  line: {
    position: 'absolute',
    top: wp('5%'),
    width: 2,
    height: '100%',
    backgroundColor: '#bfcc25'
  },
  content: {
    flex: 1,
    paddingLeft: wp('3%')
  },
  role: {
    fontSize: hp('2.1%'),
    fontWeight: 'bold',
    color: 'black'
  },
  school: {
    fontSize: hp('1.6%'),
    color: '#bfcc25',
    fontWeight:'bold',
    marginVertical: hp('0.5%')
  },
  description: {
    fontSize: hp('1.6%'),
    color: 'gray',
    lineHeight: hp('2.5%')
  }
})

