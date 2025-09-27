import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import Header from '../../components/Header';
import TypeTransfer from '../../components/TypeTransfer'; 

export default function Home({ navigation }) {
  return (
    <View style={styles.container}>
        <Header name="Transações" navigation={navigation} />
        <TypeTransfer />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa'
  },
  content: {
    flex: 1,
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