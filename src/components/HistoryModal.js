import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal } from 'react-native';
import styles from '../styles/styles';


export default function HistoryModal({ visible, onClose, data = [] }) {
return (
<Modal visible={visible} animationType="slide" onRequestClose={onClose}>
<View style={styles.container}>
<Text style={styles.header}>Conversion History</Text>
<FlatList
data={data}
keyExtractor={i => i.id}
renderItem={({ item }) => (
<View style={styles.historyRow}>
<Text style={styles.historyText}>{item.amount} {item.from} → {item.result} {item.to}</Text>
<Text style={styles.historySmall}>{new Date(item.date).toLocaleString()}</Text>
</View>
)}
/>
<TouchableOpacity style={styles.button} onPress={onClose}>
<Text style={styles.buttonText}>Close</Text>
</TouchableOpacity>
</View>
</Modal>
);
}