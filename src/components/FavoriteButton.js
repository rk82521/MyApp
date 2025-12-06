import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import styles from '../styles/styles';


export default function FavoriteButton({ onPress }) {
return (
<TouchableOpacity style={styles.smallButton} onPress={onPress}>
<Text style={styles.smallButtonText}>Save Favorite</Text>
</TouchableOpacity>
);
}