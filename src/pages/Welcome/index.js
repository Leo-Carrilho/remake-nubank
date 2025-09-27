import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import * as Animatable from 'react-native-animatable';

export default function Welcome() {
    const navigation = useNavigation();

  return (
    <View style={styles.container}>
        <View style={styles.containerLogo} >
            <Animatable.Image
                 source={require('../../../assets/icon-nubank.png')}
                style={{ width: 150, height: 150 }}
                resizeMode='contain'
                animation='fadeInUp'
            />
        </View>

        <Animatable.View style={styles.containerForm} animation='fadeInUp' delay={600}>
            <Text style={styles.title}>Monitore suas finanças de forma simples!</Text>
            <Text style={styles.subtitle}>Faça seu login para começar</Text>

              <TouchableOpacity style={styles.button} activeOpacity={0.7} onPress={() => navigation.navigate('SignIn')}>
            <Text style={styles.buttonText}>Acessar</Text>
        </TouchableOpacity>
        </Animatable.View>

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8000ff',
  },
  containerLogo: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
    
  },
  containerForm: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingStart: '5%',
    paddingEnd: '5%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 28,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 12,
  },
  button: {
    backgroundColor: '#8000ff',
    borderRadius: 25,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
