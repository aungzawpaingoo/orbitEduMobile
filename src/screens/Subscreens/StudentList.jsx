import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const dummyStudents = Array.from({ length: 20 }, (_, i) => ({
  id: `${i + 1}`,
  name: `Student ${i + 1}`,
  roll: `${i + 1}`.padStart(2, '0'),
  gender: i % 2 === 0 ? 'Male' : 'Female',
  class: `Grade ${Math.floor(i / 5) + 1}`,
  section: ['A', 'B', 'C'][i % 3],
  present: i % 2 === 0,
}));

const StudentList = () => {
  const [students] = useState(dummyStudents);
  const navigation = useNavigation();

  const renderStatus = (present) => (
    <View style={styles.statusContainer}>
      <View
        style={[
          styles.statusDot,
          { backgroundColor: present ? '#22c55e' : '#ef4444' },
        ]}
      />
      <Text style={styles.statusText}>{present ? 'Present' : 'Absent'}</Text>
    </View>
  );

  const renderItem = ({ item }) => {
    const initials = item.name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    return (
      <TouchableOpacity
        style={styles.itemContainer}
        activeOpacity={0.7}
        onPress={() =>
          navigation.navigate('StudentDetails', {
            student: item,
          })
        }
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.content}>Roll No: {item.roll}</Text>
        </View>
        {renderStatus(item.present)}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={{ paddingBottom: hp('2%') }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default StudentList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: wp('4%'),
    paddingTop: hp('0.5%'),
    paddingBottom: hp('2%'),
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp('2%'),
  },
  avatar: {
    width: wp('11%'),
    height: wp('11%'),
    backgroundColor: '#bfcc25',
    borderRadius: wp('1.5%'),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp('3%'),
  },
  avatarText: {
    fontWeight: '600',
    fontSize: hp('2%'),
    color: 'white',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontWeight: '600',
    fontSize: wp('4%'),
    color: '#111827',
    marginBottom: hp('0.5%'),
  },
  content: {
    fontSize: wp('3.6%'),
    color: '#6b7280',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: wp('2.5%'),
    height: wp('2.5%'),
    borderRadius: wp('1.25%'),
    marginRight: wp('1.5%'),
  },
  statusText: {
    color: 'black',
    fontSize: wp('3.6%'),
    fontWeight: '500',
  },
  separator: {
    height: 1,
    backgroundColor: '#f1f5f9',
  },
});
