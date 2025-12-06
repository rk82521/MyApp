import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import CurrencyPicker from "../components/CurrencyPicker";
import SwapButton from "../components/SwapButton";
import HistoryModal from "../components/HistoryModal";
import { CURRENCIES } from "../constants/currencies";
import { getBestRate } from "../services/currencyService";
import { saveHistory } from "../utils/storage";
import styles from "../styles/styles";

/* rupeeflow logo data URI (simple SVG) */
const RUPEEFLOW_SVG = `data:image/svg+xml;utf8,
<svg xmlns='http://www.w3.org/2000/svg' width='200' height='60' viewBox='0 0 200 60'>
  <rect width='200' height='60' rx='10' fill='%2322569a'/>
  <text x='18' y='37' font-family='Arial' font-weight='700' font-size='22' fill='white'>RupeeFlow</text>
  <text x='150' y='37' font-family='Arial' font-weight='700' font-size='22' fill='%23ffe082'>₹</text>
</svg>`;

export default function HomeScreen({ favorites = [], onSaveFavorite, history = [], onAddHistory }) {
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [amount, setAmount] = useState("1");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [usingCache, setUsingCache] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const convert = async () => {
    if (!amount || isNaN(Number(amount))) {
      Alert.alert("Enter a valid numeric amount");
      return;
    }
    setLoading(true);
    setUsingCache(false);
    setResult("");

    const res = await getBestRate(from, to);
    if (!res) {
      setLoading(false);
      Alert.alert("Conversion failed", "No live rate and no cached rate available.");
      return;
    }
    const rate = res.rate;
    if (res.source === "cache") setUsingCache(true);

    const converted = Number(amount) * rate;
    const formatted = converted.toFixed(4);
    setResult(formatted);

    const record = { id: Date.now().toString(), from, to, amount: Number(amount), result: formatted, rate, date: new Date().toISOString() };
    onAddHistory && onAddHistory(record);
    await saveHistory([record, ...history].slice(0, 100));
    setLoading(false);
  };

  const swap = () => { const a = from; setFrom(to); setTo(a); };

  const saveFavorite = () => {
    if (onSaveFavorite) onSaveFavorite({ from, to });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logoText}>RupeeFlow</Text>

      <Text style={styles.label}>From</Text>
      <CurrencyPicker selected={from} onValueChange={setFrom} list={CURRENCIES} placeholder="From" />

      <Text style={styles.label}>To</Text>
      <CurrencyPicker selected={to} onValueChange={setTo} list={CURRENCIES} placeholder="To" />

      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />
        <SwapButton onPress={swap} />
      </View>

      <TouchableOpacity style={styles.button} onPress={convert} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? "Converting..." : "Convert"}</Text>
      </TouchableOpacity>

      {result !== "" && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>{result} {to}</Text>
          <Text style={styles.smallText}>{usingCache ? "Showing cached rate (offline)" : "Live rate used"}</Text>
        </View>
      )}

      <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 12 }}>
        <TouchableOpacity style={styles.smallButton} onPress={() => setModalVisible(true)}>
          <Text style={styles.smallButtonText}>History</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.smallButton} onPress={saveFavorite}>
          <Text style={styles.smallButtonText}>Save Favorite</Text>
        </TouchableOpacity>
      </View>

      <HistoryModal visible={modalVisible} onClose={() => setModalVisible(false)} data={history} />
    </View>
  );
}
