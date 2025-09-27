import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TouchableOpacity, 
  TextInput, 
  KeyboardAvoidingView, 
  Platform,
  ScrollView
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import * as Animatable from 'react-native-animatable';

export default function SignIn() {
    const navigation = useNavigation();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <View style={styles.container}>
            {/* Logo Section */}
            <Animatable.View style={styles.logoContainer} animation='fadeInUp' delay={600}>
                <Image
                    source={require('../../../assets/icon-nubank.png')}
                    style={styles.logo}
                    resizeMode='contain'
                />
            </Animatable.View>

            {/* Form Section */}
            <KeyboardAvoidingView 
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.formContainer}
            >
                <Animatable.View 
                    style={styles.formContent}
                    animation='fadeInUp'
                    duration={800}
                >
                    <ScrollView 
                        contentContainerStyle={styles.scrollContent}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                    >
                        <Text style={styles.title}>Faça login em sua conta</Text>
                        <Text style={styles.subtitle}>Informe seus dados para acessar</Text>

                        <View style={styles.inputGroup}>
                            <Animatable.View animation="fadeInRight" delay={200}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="E-mail ou CPF"
                                    placeholderTextColor="#aaa"
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                />
                            </Animatable.View>
                            
                            <Animatable.View animation="fadeInRight" delay={300}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Senha"
                                    placeholderTextColor="#aaa"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry
                                    autoCorrect={false}
                                />
                            </Animatable.View>
                        </View>

                        <Animatable.View animation="fadeInUp" delay={400}>
                            <TouchableOpacity 
                                style={styles.button}
                                activeOpacity={0.8}
                                onPress={() => navigation.navigate('Main')} 
                            >
                                <Text style={styles.buttonText}>Entrar</Text>
                            </TouchableOpacity>
                        </Animatable.View>

                        <Animatable.View animation="fadeInUp" delay={500}>
                            <TouchableOpacity style={styles.forgotLink}>
                                <Text style={styles.forgotText}>Esqueci minha senha</Text>
                            </TouchableOpacity>
                        </Animatable.View>
                    </ScrollView>
                </Animatable.View>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#8000ff',
    },
    logoContainer: {
        height: '40%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logo: {
        width: 150,
        height: 150,
    },
    formContainer: {
        flex: 1,
        backgroundColor: '#fff',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
    },
    formContent: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingTop: 30,
        paddingBottom: 40,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 30,
    },
    inputGroup: {
        marginBottom: 20,
    },
    input: {
        backgroundColor: '#f6f6f6',
        borderRadius: 10,
        padding: 16,
        marginBottom: 15,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#eee',
    },
    button: {
        backgroundColor: '#8000ff',
        borderRadius: 25,
        padding: 16,
        alignItems: 'center',
        marginTop: 10,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    forgotLink: {
        alignItems: 'center',
        marginTop: 20,
    },
    forgotText: {
        color: '#8000ff',
        fontSize: 14,
    },
});