import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { Searchbar } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import PagerView from 'react-native-pager-view';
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

const FeesCollection = () => {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const pagerRef = useRef(null);
  const indicatorPosition = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation();

  const unpaidStudents = dummyStudents.filter((s) => s.present === false);
  const paidStudents = dummyStudents.filter((s) => s.present === true);

  const filteredUnpaid = unpaidStudents.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );
  const filteredPaid = paidStudents.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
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
          navigation.navigate('Feespaymentoption', {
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
      </TouchableOpacity>
    );
  };

  const handleTabPress = (index) => {
    setActiveTab(index);
    pagerRef.current.setPage(index);
  };

  const onPageSelected = (e) => {
    const position = e.nativeEvent.position;
    setActiveTab(position);
    Animated.timing(indicatorPosition, {
      toValue: position,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const indicatorWidth = wp('50%');

  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        <TouchableOpacity style={styles.tabItem} onPress={() => handleTabPress(0)}>
          <Ionicons
            name="person-remove-outline"
            size={wp('5%')}
            color={activeTab === 0 ? '#bfcc25' : '#6b7280'}
            style={{ marginRight: wp('1.5%') }}
          />
          <Text style={[styles.tabText, activeTab === 0 && styles.tabTextActive]}>
            Unpaid Students
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => handleTabPress(1)}>
          <Ionicons
            name="person-add-outline"
            size={wp('5%')}
            color={activeTab === 1 ? '#bfcc25' : '#6b7280'}
            style={{ marginRight: wp('1.5%') }}
          />
          <Text style={[styles.tabText, activeTab === 1 && styles.tabTextActive]}>
            Paid Students
          </Text>
        </TouchableOpacity>
        <Animated.View
          style={[
            styles.indicator,
            { transform: [{ translateX: Animated.multiply(indicatorPosition, indicatorWidth) }] },
          ]}
        />
      </View>

      <Searchbar
        placeholder="Search student"
        value={query}
        onChangeText={setQuery}
        mode="bar"
        style={styles.searchBar}
        inputStyle={{ fontSize: wp('3.8%') }}
        iconColor="#9ca3af"
        placeholderTextColor="#9ca3af"
      />

      <PagerView
        style={{ flex: 1 }}
        initialPage={0}
        ref={pagerRef}
        onPageSelected={onPageSelected}
      >
        <View key="1" style={{ flex: 1 }}>
          <FlatList
            data={filteredUnpaid}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            contentContainerStyle={{ paddingBottom: hp('2%') }}
            showsVerticalScrollIndicator={false}
          />
        </View>
        <View key="2" style={{ flex: 1 }}>
          <FlatList
            data={filteredPaid}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            contentContainerStyle={{ paddingBottom: hp('2%') }}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </PagerView>
    </View>
  );
};

export default FeesCollection;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: wp('4%'),
    paddingTop: hp('1%'),
  },
  tabContainer: {
    flexDirection: 'row',
    position: 'relative',
    borderBottomWidth: 0,
    borderBottomColor: '#e5e7eb',
    marginBottom: hp('1%'),
  },
  tabItem: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: hp('1.5%'),
  },
  tabText: {
    fontSize: hp('1.9%'),
    color: '#6b7280',
    fontWeight: '400',
  },
  tabTextActive: {
    color: '#bfcc25',
    fontWeight: '600',
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: wp('50%'),
    height: 1,
    backgroundColor: '#bfcc25',
    borderRadius: 2,
  },
  searchBar: {
    marginBottom: hp('1.5%'),
    borderRadius: wp('3%'),
    backgroundColor: 'white',
    height: hp('6%'),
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
    borderRadius: wp('2%'),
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
    marginBottom: hp('0.4%'),
  },
  content: {
    fontSize: wp('3.6%'),
    color: '#6b7280',
  },
  separator: {
    height: 1,
    backgroundColor: '#f1f5f9',
  },
});
