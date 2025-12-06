import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import styles from '../styles/styles';


export default function SwapButton({ onPress }) {
return (
<TouchableOpacity onPress={onPress} style={styles.swapButton}>
<Text style={{ fontWeight: '700' }}>⇄ Swap</Text>
</TouchableOpacity>
);
}