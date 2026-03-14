import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Linking,
  Image,
  StatusBar,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Portal, Dialog, Button, Provider } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

const ContactList = () => {
  const [activeTab, setActiveTab] = useState('School Admin');
  const [selectedKid, setSelectedKid] = useState('Leo');
  const [visible, setVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const kids = [
    { id: '1', name: 'Leo', grade: 'Grade 2', image: 'https://media.istockphoto.com/id/1399611777/photo/portrait-of-a-smiling-little-brown-haired-boy-looking-at-the-camera-happy-kid-with-good.jpg?s=612x612&w=0&k=20&c=qZ63xODwrnc81wKK0dwc3tOEf2lghkQQKmotbF11q7Q=' },
    { id: '2', name: 'Mia', grade: 'Grade K', image: 'https://static.vecteezy.com/system/resources/thumbnails/069/394/382/small/joyful-asian-girl-with-ponytails-laughing-resting-chin-on-hands-white-background-free-photo.jpg' },
    { id: '3', name: 'Baby Alex', grade: 'Nursery', image: 'https://t3.ftcdn.net/jpg/02/84/51/00/360_F_284510053_9EA7vNLlgeZajPOMzaToA8gAOqgDWDtW.jpg' },
  ];

  const tabs = ['School Admin', 'Teachers', 'Clerk'];

  const contactData = {
    'School Admin': [
      { id: '1', name: 'Sarah Wilson', role: 'Principal', phone: '+123456789', email: 'principal@school.com' },
      { id: '2', name: 'James Bond', role: 'Vice Principal', phone: '+198765432', email: 'vp@school.com' },
    ],
    'Teachers': [
      { id: '3', name: 'Emily Blunt', role: 'Math Teacher', phone: '+112233445', email: 'emily@school.com' },
      { id: '4', name: 'Robert Fox', role: 'English Head', phone: '+155667788', email: 'robert@school.com' },
    ],
    'Clerk': [
      { id: '5', name: 'Alice Freeman', role: 'Senior Clerk', phone: '+100998877', email: 'clerk1@school.com' },
      { id: '6', name: 'John Doe', role: 'Front Desk', phone: '+177665544', email: 'info@school.com' },
    ],
  };

  const openContact = (user) => {
    setSelectedUser(user);
    setVisible(true);
  };

  const renderItem = ({ item }) => {
    const initials = item.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    return (
      <TouchableOpacity style={styles.itemContainer} activeOpacity={0.7} onPress={() => openContact(item)}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{initials}</Text></View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.content}>{item.role}</Text>
        </View>
        <View style={styles.statusContainer}>
          <View style={[styles.statusDot, { backgroundColor: '#bfcc25' }]} />
          <Text style={styles.statusText}>View</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <Provider>
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" />

        {/* --- Kid Filter (Top) --- */}
        <View style={styles.kidFilterContainer}>
          {kids.map((kid) => (
            <TouchableOpacity key={kid.id} onPress={() => setSelectedKid(kid.name)} style={styles.kidItem}>
              <View style={[styles.kidImageOutline, selectedKid === kid.name && styles.activeKidOutline]}>
                <Image source={{ uri: kid.image }} style={styles.kidImage} />
              </View>
              <Text style={[styles.kidNameText, selectedKid === kid.name && styles.activeKidName]}>
                {kid.name} - {kid.grade}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* --- Responsive Flat Tabs --- */}
        <View style={styles.tabBar}>
          {tabs.map((tab) => (
            <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={[styles.tabButton, activeTab === tab && styles.activeTabButton]}>
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <FlatList
          data={contactData[activeTab]}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          showsVerticalScrollIndicator={false}
        />

        {/* --- Fixed Clean Dialog (Matches Screenshot) --- */}
        <Portal>
          <Dialog visible={visible} onDismiss={() => setVisible(false)} style={styles.dialog}>
            <View style={styles.dialogHeader}>
              <Text style={styles.dialogHeaderTitle}>Contact Details</Text>
            </View>
            
            <Dialog.Content style={styles.dialogContent}>
              {selectedUser && (
                <View style={styles.infoWrapper}>
                  <View style={styles.infoBlock}>
                    <Text style={styles.infoLabel}>NAME</Text>
                    <Text style={styles.infoValue}>{selectedUser.name}</Text>
                  </View>
                  <View style={styles.infoBlock}>
                    <Text style={styles.infoLabel}>DESIGNATION</Text>
                    <Text style={styles.infoValue}>{selectedUser.role}</Text>
                  </View>
                  <View style={styles.infoBlock}>
                    <Text style={styles.infoLabel}>EMAIL</Text>
                    <Text style={styles.infoValue}>{selectedUser.email}</Text>
                  </View>
                </View>
              )}
            </Dialog.Content>

            <Dialog.Actions style={styles.dialogActions}>
              <TouchableOpacity onPress={() => setVisible(false)}>
                <Text style={styles.closeBtnText}>Close</Text>
              </TouchableOpacity>
              <Button 
                mode="contained" 
                icon="phone"
                onPress={() => Linking.openURL(`tel:${selectedUser?.phone}`)} 
                buttonColor="#bfcc25"
                style={styles.callBtn}
                labelStyle={styles.callBtnLabel}
              >
                Call Now
              </Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
      </View>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  
  /* Kid Filter */
  kidFilterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: hp('2%'),
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  kidItem: { alignItems: 'center' },
  kidImageOutline: {
    padding: wp('0.5%'),
    borderRadius: wp('10%'),
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  activeKidOutline: { borderColor: '#bfcc25' },
  kidImage: { width: wp('12%'), height: wp('12%'), borderRadius: wp('6%') },
  kidNameText: { fontSize: wp('3%'), color: '#6B7280', marginTop: hp('0.8%'), fontWeight: '600' },
  activeKidName: { color: '#111827', fontWeight: '800' },

  /* Tabs */
  tabBar: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  tabButton: { flex: 1, paddingVertical: hp('2%'), alignItems: 'center' },
  activeTabButton: { borderBottomWidth: 3, borderBottomColor: '#bfcc25' },
  tabText: { fontSize: wp('3.5%'), fontWeight: '600', color: '#9CA3AF' },
  activeTabText: { color: '#111827', fontWeight: '800' },

  /* List Items */
  itemContainer: { flexDirection: 'row', alignItems: 'center', paddingVertical: hp('2.2%'), paddingHorizontal: wp('5%') },
  avatar: { width: wp('11%'), height: wp('11%'), backgroundColor: '#bfcc25', borderRadius: wp('1.5%'), alignItems: 'center', justifyContent: 'center', marginRight: wp('4%') },
  avatarText: { fontWeight: '700', fontSize: wp('4%'), color: '#FFFFFF' },
  textContainer: { flex: 1 },
  title: { fontWeight: '800', fontSize: wp('4.2%'), color: '#111827' },
  content: { fontSize: wp('3.6%'), color: '#64748B', marginTop: hp('0.2%') },
  statusContainer: { flexDirection: 'row', alignItems: 'center' },
  statusDot: { width: wp('2%'), height: wp('2%'), borderRadius: wp('1%'), marginRight: wp('1.5%') },
  statusText: { fontSize: wp('3.8%'), fontWeight: '600', color: '#111827' },
  separator: { height: 1, backgroundColor: '#F1F5F9', marginHorizontal: wp('5%') },

  /* Fixed Dialog (Matches Screenshot) */
  dialog: { backgroundColor: '#FFFFFF', borderRadius: wp('1%'), overflow: 'hidden' },
  dialogHeader: { backgroundColor: 'white', paddingVertical: hp('0%'), alignItems: 'center' },
  dialogHeaderTitle: { color: '#bfcc25', fontSize: wp('4.5%'), fontWeight: '900' },
  dialogContent: { paddingTop: hp('3%'), paddingHorizontal: wp('8%') },
  infoWrapper: { gap: hp('2%') },
  infoLabel: { fontSize: wp('3%'), color: '#9CA3AF', fontWeight: '900', letterSpacing: 0.5 },
  infoValue: { fontSize: wp('4.2%'), color: '#111827', fontWeight: '700', marginTop: hp('0.2%') },
  dialogActions: { paddingBottom: hp('2.5%'), paddingRight: wp('6%'), alignItems: 'center' },
  closeBtnText: { color: '#9CA3AF', fontWeight: '700', fontSize: wp('4%'), marginRight: wp('6%') },
  callBtn: { borderRadius: wp('1.5%'), paddingHorizontal: wp('1%') },
  callBtnLabel: { fontWeight: '900', fontSize: wp('3.8%'), color: 'white' },
});

export default ContactList;