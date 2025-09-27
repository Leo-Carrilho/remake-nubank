import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text, FlatList } from 'react-native';
import Header from '../../components/Header';
import Balance from '../../components/Balance';
import Actions from '../../components/Actions';
import Movements from '../../components/Movements';
import Cards from '../../components/Cards';
import Fatura from '../../components/Fatura';

const list = [
  {
    id: 1,
    label: 'Boleto conta de luz',
    value: '300,90',
    date: '17/09/2025',
    type: 0 // despesas
  },
  {
    id: 2,
    label: 'Pix cliente João',
    value: '45,90',
    date: '10/09/2025',
    type: 1 // entrada
  },
  {
    id: 3,
    label: 'Remuneração',
    value: '9.350,40',
    date: '05/09/2025',
    type: 1 // entrada
  },
  {
    id: 4,
    label: 'Pichau: Teclado branco',
    value: '200,50',
    date: '28/08/2025',
    type: 0 // despesas
  },
];

export default function Home({ navigation }) {
  return (
    <View style={styles.container}>
      <Header name="Leonardo Carrilho Macedo" navigation={navigation} />
        <Balance saldo="R$ 15.000,00" gastos="R$ -390,00" />
      <FlatList
        style={styles.list}
        data={list}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <Movements data={item} />}
        ListHeaderComponent={() => (
          <>
          
            <Actions />
            <Cards />
            <Fatura />
            <Text style={styles.title}>Ultimas transações</Text>
          </>
        )}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa'
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 14,
    marginLeft: 14,
    marginBottom: 8
  },
  list: {
    marginStart: 14,
    marginEnd: 14
  }
});
