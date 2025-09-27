import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useNavigation } from "@react-navigation/native";

export default function Actions() {
  const navigation = useNavigation();

  return (
     <ScrollView style={styles.container} horizontal={true} showsHorizontalScrollIndicator={false}>

       <TouchableOpacity style={styles.actionButton}>
        <View style={styles.areaButton}> 
          <MaterialIcons name="pix" size={24} color="black" />
        </View>
        <Text style={styles.labelButton}>Pix</Text>
       </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
        <View style={styles.areaButton}> 
         <AntDesign name="barcode" size={24} color="black" />
        </View>
        <Text style={styles.labelButton}>Boletos</Text>
       </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
        <View style={styles.areaButton}> 
          <AntDesign name="credit-card" size={24} color="black" />
        </View>
        <Text style={styles.labelButton}>Pagamentos</Text>
       </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
        <View style={styles.areaButton}> 
         <MaterialIcons name="savings" size={24} color="black" />
        </View>
        <Text style={styles.labelButton}>Poupanças</Text>
       </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
        <View style={styles.areaButton}> 
         <MaterialIcons name="savings" size={24} color="black" />
        </View>
        <Text style={styles.labelButton}>Poupanças</Text>
       </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}  onPress={() => navigation.navigate('AccountTab')}>
        <View style={styles.areaButton}> 
          <AntDesign name="setting" size={24} color="black" />
        </View>
       <Text style={styles.labelButton}>Conta</Text>
       </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
        <View style={styles.areaButton}> 
          <MaterialIcons name="smartphone" size={24} color="black" />
        </View>
       <Text style={styles.labelButton}>Recarga</Text>
       </TouchableOpacity>
    </ScrollView>
   );
}

const styles = StyleSheet.create({
    container: {
        maxHeight: 84,
        marginBottom: 14,
        marginTop: 18,
        paddingStart: 14,
        paddingEnd: 14
    },
    areaButton: {
        width: 56,
        height: 56,
        borderRadius: 30,
        backgroundColor: '#ecf0f1',
        justifyContent: 'center',
        alignItems: 'center'
    },
    actionButton: {
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 32
    },
    labelButton: {
        fontSize: 14,
        marginTop: 4,
        color: '#000'
    }
});