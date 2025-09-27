import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';

const list = [
  {
    id: 1,
    label: 'Boleto conta de luz',
    value: '300,90',
    date: '17/09/2025',
    type: 0, // despesa
    method: 'boleto'
  },
  {
    id: 2,
    label: 'Pix cliente João',
    value: '45,90',
    date: '10/09/2025',
    type: 1, // entrada
    method: 'pix'
  },
  {
    id: 3,
    label: 'Salário',
    value: '9.350,40',
    date: '05/09/2025',
    type: 1, // entrada
    method: 'pix'
  },
  {
    id: 4,
    label: 'Pichau: Teclado branco',
    value: '200,50',
    date: '28/08/2025',
    type: 0, // despesa
    method: 'boleto'
  },
   {
    id: 5,
    label: 'Bradesco: Transferência',
    value: '15,85',
    date: '20/08/2025',
    type: 1, // despesa
    method: 'pix'
  },
   {
    id: 6,
    label: 'Supermercados Delta',
    value: '297,89',
    date: '15/08/2025',
    type: 0, // despesa
    method: 'cartao'
  },
   {
    id: 7,
    label: 'Mercado Livre',
    value: '21,00',
    date: '07/08/2025',
    type: 0, // despesa
    method: 'boleto'
  },
   {
    id: 8,
    label: 'Everaldo Teixeira',
    value: '35,40',
    date: '30/07/2025',
    type: 1, // despesa
    method: 'pix'
  },
   {
    id: 9,
    label: 'Kelly Cristina',
    value: '9,50',
    date: '26/07/2025',
    type: 1, // despesa
    method: 'pix'
  },
];

export default function TypeTransfer() {
  const [filter, setFilter] = useState('all'); // estado do filtro

  // Filtra a lista conforme filtro selecionado
  const filteredList = filter === 'all'
    ? list
    : list.filter(item => item.method === filter);

  return (
    <View style={styles.content}>
      {/* Botões de filtro */}
      <View style={styles.filterRow}>
        <TouchableOpacity
          style={[styles.filterButton, filter === 'all' && styles.filterActive]}
          onPress={() => setFilter('all')}
        >
          <Text style={styles.filterText}>Todos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterButton, filter === 'pix' && styles.filterActive]}
          onPress={() => setFilter('pix')}
        >
          <Text style={styles.filterText}>Pix</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterButton, filter === 'boleto' && styles.filterActive]}
          onPress={() => setFilter('boleto')}
        >
          <Text style={styles.filterText}>Boleto</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterButton, filter === 'cartao' && styles.filterActive]}
          onPress={() => setFilter('cartao')}
        >
          <Text style={styles.filterText}>Cartão</Text>
        </TouchableOpacity>
      </View>

      {/* Lista */}
      <FlatList
        style={styles.list}
        data={filteredList}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.date}>{item.date}</Text>

            <View style={styles.row}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>{item.label}</Text>

                <View style={[
                  styles.badge,
                  item.method === 'pix' && { backgroundColor: '#3498db' },
                  item.method === 'boleto' && { backgroundColor: '#9b59b6' },
                  item.method === 'cartao' && { backgroundColor: '#f39c12' }
                ]}>
                  <Text style={styles.badgeText}>
                    {item.method.toUpperCase()}
                  </Text>
                </View>
              </View>

              <Text style={item.type === 1 ? styles.income : styles.expense}>
                {item.type === 1 ? `+ R$ ${item.value}` : `- R$ ${item.value}`}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  filterRow: {
    flexDirection: 'row',
    marginVertical: 10,
    justifyContent: 'space-around'
  },
  filterButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 30,
    backgroundColor: '#b974ffff',
  },
  filterActive: {
    backgroundColor: '#8000ff',
  },
  filterText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18
  },
  list: {
    marginTop: 30,
    marginStart: 14,
    marginEnd: 14,
  },
  item: {
    marginBottom: 20,
    borderBottomWidth: 0.5,
    borderColor: '#ddd',
    paddingBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  date: {
    color: '#999',
    fontWeight: 'bold',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  income: {
    fontSize: 16,
    color: '#2ecc71',
    fontWeight: 'bold',
  },
  expense: {
    fontSize: 16,
    color: '#e74c3c',
    fontWeight: 'bold',
  },
  badge: {
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fff',
  },
});
