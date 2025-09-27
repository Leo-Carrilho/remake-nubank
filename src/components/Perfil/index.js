import { StyleSheet, Text, View} from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function Perfil() {
  return (
    <View style={styles.container}>
    <MaterialCommunityIcons name="account-box" size={50} color="#400177" />
       <View style={styles.item}>

        <View style={styles.box}>
             <Text style={styles.itemTitle}>Perfil</Text>

             <View style={styles.content}>
             <Text style={styles.balance}>Leonardo Carrilho Macedo</Text>
             <Text style={styles.balance}>26/10/2008</Text>
             <Text style={styles.balance}>XXX.XXX.XXX-50</Text>
             </View>
        </View>
       </View>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingStart: 18,
    paddingEnd: 18,
    marginTop: 24,
    marginStart: 14,
    marginEnd: 14,
    borderRadius: 4,
    paddingTop: 22,
    paddingBottom: 22,
    zIndex: 99
  },
    itemTitle: {
       fontSize: 22,
       color: '#000',

    },
    content: {
         flexDirection: 'wrap',
            alignItems: 'flex-start',
            gap: 5,
             marginTop: 10,
    },
    currencySymbol: {
        color: '#DADADA',
        marginRight: 6,
    },
    balance: {
        fontSize: 18,
        color: '#000',
    },
    box: {
        padding: 8
    }
})
