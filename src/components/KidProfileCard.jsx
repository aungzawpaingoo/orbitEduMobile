// components/KidProfileCard.js
import React from 'react'
import { View, StyleSheet, Image, Pressable } from 'react-native'
import { Text } from 'react-native-paper'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const ACCENT = '#bfcc25'
const BORDER = '#eaeaea'
const BLACK = '#000'
const MUTED = '#666'
const WHITE = '#fff'

export default function KidProfileCard({ kid, selected, onPress }) {
  return (
    <Pressable onPress={onPress}>
      <View
        style={[
          styles.card,
          selected && styles.cardSelected,
        ]}
      >
        {/* Left */}
        <View style={styles.left}>
          <Image source={{ uri: kid.avatar }} style={styles.avatar} />
        </View>

        {/* Right */}
        <View style={styles.right}>
          <Text style={styles.name}>{kid.name}</Text>
          <Text style={styles.meta}>{kid.grade}</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Student ID</Text>
            <Text style={styles.value}>{kid.studentId}</Text>
          </View>

          <Text style={styles.school}>{kid.school}</Text>
        </View>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    width: wp(80),
    height: hp(18),
    flexDirection: 'row',
    borderRadius: wp(4),
    backgroundColor: WHITE,
    borderWidth: 1,
    borderColor: BORDER,
    marginRight: wp(4),
    padding: wp(4),
  },
  cardSelected: {
    borderColor: ACCENT,
    backgroundColor: '#fbfce8',
  },

  left: {
    justifyContent: 'center',
    marginRight: wp(4),
  },
  avatar: {
    width: wp(14),
    height: wp(14),
    borderRadius: wp(7),
  },

  right: {
    flex: 1,
    justifyContent: 'space-between',
  },

  name: {
    fontSize: wp(4.5),
    fontWeight: '600',
    color: BLACK,
  },
  meta: {
    fontSize: wp(3.4),
    color: MUTED,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: wp(3),
    color: MUTED,
  },
  value: {
    fontSize: wp(3),
    color: BLACK,
    fontWeight: '500',
  },

  school: {
    fontSize: wp(3.2),
    color: MUTED,
  },
})
