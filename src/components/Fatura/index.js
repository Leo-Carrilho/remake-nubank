import { View, Text, StyleSheet, TouchableOpacity} from 'react-native';



export default function Fatura() {
  return (
    <View 
      style={styles.container} 
      onPress={() => navigation.navigate("Cartoes")}
    >
      <View style={styles.content}>
        <Text style={styles.labelButton}>Fatura Atual</Text>
        <View style={styles.contentFatura}>
            <Text style={styles.labelFatura}>
                R$ 1.900,45
            </Text>
        </View>

        <TouchableOpacity style={styles.buttonFatura}> 
            <TouchableOpacity style={styles.buttonOptions}> 
               <Text style={styles.buttonPagar}>
                    Pagar
               </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonOptions}> 
                <Text style={styles.buttonParcelar}> 
                    Parcelar
                </Text>
            </TouchableOpacity>
        </TouchableOpacity>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
    container: {    
        paddingStart: 14,
        paddingEnd: 14,
        marginTop: 10
    },
    content: {
        backgroundColor: '#ecf0f1',
        justifyContent: 'center',
        padding: 18,
        borderRadius: 10
    },
    labelButton: {
        fontSize: 19,
        fontWeight: 'bold'
    },
    labelFatura: {
        fontSize: 17,
    },
    buttonFatura: {
        flexDirection: 'row',
        gap: 10
    },
    buttonPagar: {
        backgroundColor: '#5506a3ff',
        color: '#ffffff',
        padding: 6,
        paddingStart: 12,
        paddingEnd: 12,
        borderRadius: 44
    },
    buttonOptions: {
        marginTop: 10
    },
    buttonParcelar: {
        backgroundColor: '#6c6c6cff',
        color: '#ffffff',
        padding: 6,
        paddingStart: 12,
        paddingEnd: 12,
        borderRadius: 44
    }
})