import React, { useState } from 'react';
import { View, TextInput, FlatList, TouchableOpacity, Text } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import styles from '../styles/styles';


export default function CurrencyPicker({ selected, onValueChange, list = [], placeholder = 'Select' }) {
const [search, setSearch] = useState('');


const filtered = list.filter(c => (c.code + ' ' + c.name).toLowerCase().includes(search.toLowerCase()));


return (
<View style={{ marginVertical: 6 }}>
<TextInput placeholder={`Search ${placeholder}`} value={search} onChangeText={setSearch} style={styles.search} />
{search.length > 0 ? (
<FlatList
data={filtered}
keyExtractor={i => i.code}
style={styles.searchList}
renderItem={({ item }) => (
<TouchableOpacity style={styles.searchRow} onPress={() => { setSearch(''); onValueChange(item.code); }}>
<Text style={{ fontSize: 16 }}>{item.flag} {item.name} ({item.code})</Text>
</TouchableOpacity>
)}
/>
) : (
<Picker selectedValue={selected} onValueChange={onValueChange} style={styles.picker}>
{list.map(c => <Picker.Item key={c.code} label={`${c.flag} ${c.name} (${c.code})`} value={c.code} />)}
</Picker>
)}
</View>
);
}