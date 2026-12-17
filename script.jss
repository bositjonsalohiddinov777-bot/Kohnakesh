import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView, Alert } from 'react-native';

const MENU = [
  { id: '1', name: 'Пепперони Фреш', desc: 'Пикантная пепперони, моцарелла, томаты', price: 45000 },
  { id: '2', name: 'Сырная', desc: 'Моцарелла, сыры чеддер и пармезан, соус альфредо', price: 39000 },
  { id: '3', name: 'Мясная', desc: 'Цыпленок, ветчина, пепперони, острые колбаски', price: 59000 },
  { id: '4', name: 'Додстер', desc: 'Горячая закуска с цыпленком и томатами в лепешке', price: 25000 },
];

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  const handleOrder = () => {
    Alert.alert('Заказ оформлен!', `Сумма к оплате: ${totalPrice} сум. Ожидайте курьера!`);
    setCart([]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Шапка */}
      <View style={styles.header}>
        <Text style={styles.logo}>🍕 DODO CLONE</Text>
        <Text style={styles.delivery}>Доставка за 30 мин</Text>
      </View>

      {/* Список меню */}
      <FlatList
        data={MENU}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemDesc}>{item.desc}</Text>
            </View>
            <TouchableOpacity style={styles.priceButton} onPress={() => addToCart(item)}>
              <Text style={styles.priceText}>{item.price} сум</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Кнопка корзины внизу */}
      {cart.length > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.cartButton} onPress={handleOrder}>
            <Text style={styles.cartText}>
              Заказать ({cart.length} шт.) • {totalPrice} сум
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 30 },
  header: { padding: 16, borderBottomWidth: 1, borderColor: '#eee' },
  logo: { fontSize: 22, fontWeight: 'bold', color: '#FF6900' },
  delivery: { fontSize: 13, color: '#666', marginTop: 2 },
  list: { padding: 16, paddingBottom: 100 },
  card: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderColor: '#f0f0f0' },
  cardInfo: { flex: 1, paddingRight: 10 },
  itemName: { fontSize: 17, fontWeight: 'bold', color: '#222' },
  itemDesc: { fontSize: 13, color: '#777', marginTop: 4 },
  priceButton: { backgroundColor: '#FFF0E6', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20 },
  priceText: { color: '#D15700', fontWeight: 'bold', fontSize: 14 },
  footer: { position: 'absolute', bottom: 20, left: 16, right: 16 },
  cartButton: { backgroundColor: '#FF6900', padding: 16, borderRadius: 25, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 5, elevation: 5 },
  cartText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
