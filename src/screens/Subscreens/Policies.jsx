import React, { useState } from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { List, useTheme } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Policies = () => {
  const [expanded, setExpanded] = useState(null);

  const handlePress = (index) => {
    setExpanded(expanded === index ? null : index);
  };

  const policies = [
    {
      title: 'Attendance Policy',
      description:
        'Teachers and clerks must be punctual and maintain regular attendance. Notify administration in advance if you will be absent.',
      icon: 'time-outline',
    },
    {
      title: 'Dress Code',
      description:
        'Staff members must dress neatly and professionally during work hours. Avoid casual or inappropriate attire.',
      icon: 'shirt-outline',
    },
    {
      title: 'Leave Policy',
      description:
        'Submit leave requests through the leave management system. Emergency leave should be reported immediately.',
      icon: 'calendar-outline',
    },
    {
      title: 'Student Interaction',
      description:
        'Maintain a respectful and professional relationship with students at all times. Avoid favoritism and misconduct.',
      icon: 'people-outline',
    },
    {
      title: 'Use of School Property',
      description:
        'Handle all school equipment responsibly. Any damage caused by negligence may require reimbursement.',
      icon: 'briefcase-outline',
    },
    {
      title: 'Confidentiality',
      description:
        'All student and staff information is confidential. Do not share it outside the school without permission.',
      icon: 'lock-closed-outline',
    },
  ];

  const theme = useTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: '#fff' }]}
      showsVerticalScrollIndicator={false}
    >
      <List.Section>
        {policies.map((item, index) => (
          <List.Accordion
            key={index}
            title={item.title}
            left={(props) => (
              <List.Icon
                {...props}
                color="#bfcc25"
                icon={() => <Ionicons name={item.icon} size={24} color="#bfcc25" />}
              />
            )}
            titleStyle={styles.title}
            style={[
              styles.accordion,
              expanded === index && styles.activeAccordion,
            ]}
            expanded={expanded === index}
            onPress={() => handlePress(index)}
          >
            <List.Item
              title={item.description}
              titleNumberOfLines={10}
              titleStyle={styles.description}
            />
          </List.Accordion>
        ))}
      </List.Section>
    </ScrollView>
  );
};

export default Policies;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp('2%'),
    paddingTop: hp('1%'),
  },
  accordion: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#f0f0f0',
  },
  activeAccordion: {
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: hp('2%'),
    fontWeight: '600',
    color: '#000',
  },
  description: {
    fontSize: wp('3.8%'),
    color: '#333',
    lineHeight: 22,
    paddingHorizontal: wp('2%'),
    paddingBottom: hp('1%'),
  },
});
