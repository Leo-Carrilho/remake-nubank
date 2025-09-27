import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';



export default function Cards() {
  const navigation = useNavigation();

  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={() => navigation.navigate("Cartoes")}
    >
      <View style={styles.content}> 
        <View className={styles.areaButton}> 
          <MaterialIcons name="credit-card" size={24} color="black" />
        </View>
        <Text style={styles.labelButton}>Cartões</Text>
      </View>
    </TouchableOpacity>
  );
}


const styles = StyleSheet.create({
    container: {    
        paddingStart: 14,
        paddingEnd: 14
    },
    content: {
        backgroundColor: '#ecf0f1',
        justifyContent: 'center',
        padding: 18,
        borderRadius: 10
    }
})