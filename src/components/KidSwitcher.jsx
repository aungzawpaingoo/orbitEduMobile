// components/KidSwitcher.js
import React from 'react'
import { FlatList } from 'react-native'
import KidProfileCard from './KidProfileCard'

export default function KidSwitcher({ kids, selectedId, onSelect }) {
  return (
    <FlatList
      horizontal
      data={kids}
      keyExtractor={(item) => item.id}
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => (
        <KidProfileCard
          kid={item}
          selected={item.id === selectedId}
          onPress={() => onSelect(item.id)}
        />
      )}
    />
  )
}
