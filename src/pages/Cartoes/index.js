import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text, Image} from 'react-native';
import HeaderGetBack from '../../components/HeaderGetBack'
import CartaoLeo from '../../../assets/CartaoLeo.png'


export default function Cartoes({navigation}) {

  return (
    <View style={styles.container}>
      <HeaderGetBack navigation={navigation}/>
      <View style={styles.content}>
        <Text style={styles.title}>Meus Cartões</Text>
        <Image source={CartaoLeo} style={styles.imgCartao} />
      </View>

      <View style={styles.contentInformacoes}>
        <View style={styles.informacoes}>
          <Text style={styles.titulo}>Senha:</Text>
          <Text style={styles.subtitulo}>*****</Text>
        </View>

        <View style={styles.informacoes}>
          <Text style={styles.titulo}>Tipo:</Text>
          <Text style={styles.subtitulo}>Débito/Crédito</Text>
        </View>

         <View style={styles.informacoes}>
          <Text style={styles.titulo}>Senha de segurança:</Text>
          <Text style={styles.subtitulo}>***</Text>
        </View>

          <View style={styles.informacoes}>
          <Text style={styles.titulo}>N° do Cartão:</Text>
          <Text style={styles.subtitulo}>123456789</Text>
        </View>
      </View>     
    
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
    fontSize: 30,
    marginTop: 14,
    marginLeft: 14,
    marginBottom: 8
  },
  list: {
    marginStart: 14,
    marginEnd: 14
  },
  imgCartao: {
  height: 240,
  resizeMode: 'contain', // garante que não distorce
  alignSelf: 'center',
  marginTop: 20
  },
  contentInformacoes: {
    flex: 1,
    backgroundColor: '#e9e9e9ff',
    borderRadius: 44
  },
  informacoes: {
    padding: 30,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  titulo: {
    fontSize: 20
  },
  subtitulo: {
    fontSize: 20
  }
});