import { View, Text, StyleSheet, StatusBar, TouchableOpacity, Image } from "react-native";
import iconNubank from '../../../assets/icon-nubank.png';

const statusBarHeight = StatusBar.currentHeight ? StatusBar.currentHeight + 22 : 64;

export default function Header({ name }) {
    return (
        <View style={styles.container}>
           <View style={styles.content}>
             <Text style={styles.useName}>{name}</Text>
                <TouchableOpacity activeOpacity={0.9} style={styles.buttonUser}>
                   <Image source={iconNubank} style={{width: 40, height: 40}} />
                </TouchableOpacity>
                
           </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#8000ff',
        paddingTop: statusBarHeight,
        flexDirection: 'row',
        paddingStart: 16,
        paddingEnd: 16,
        paddingBottom: 44,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    useName: {
        fontSize: 18,
        color: '#fff',
        fontWeight: 'bold'
    },
    buttonUser: {
        width: 45,
        height: 45,
        borderRadius: 44 / 2,
        backgroundColor: '#6f00ff',
        justifyContent: 'center',
        alignItems: 'center'
    },
});