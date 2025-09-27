import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text, TouchableOpacity, Alert, FlatList, Switch } from 'react-native';
import Header from '../../components/Header';
import Perfil from '../../components/Perfil';
import { MaterialIcons, FontAwesome, Ionicons, Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function Conta({ navigation }) {
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      "Sair",
      "Deseja realmente sair da aplicação?",
      [
        {
          text: "Cancelar",
          style: "cancel"
        },
        { 
          text: "Sair", 
          onPress: () => navigation.reset({
            index: 0,
            routes: [{ name: 'Welcome' }],
          })
        }
      ]
    );
  };

  // Transformar os dados em uma única lista plana
  const allMenuItems = [
    // Header
    { type: 'header', id: 'profile' },
    
    // Configurações de perfil
    { type: 'sectionHeader', id: 'settings-header', title: "Configurações de perfil" },
    {
      id: 1,
      title: "Meus Dados",
      icon: <FontAwesome name="user-o" size={20} color="#666" />,
      action: () => navigation.navigate('PersonalData'),
      type: 'navigation'
    },
    {
      id: 2,
      title: "Cartões",
      icon: <FontAwesome name="credit-card" size={20} color="#666" />,
      action: () => navigation.navigate('Cartoes'),
      type: 'navigation'
    },
    {
      id: 3,
      title: "Segurança",
      icon: <Feather name="shield" size={20} color="#666" />,
      action: () => navigation.navigate('Security'),
      type: 'navigation'
    },
    
    // Preferências
    { type: 'sectionHeader', id: 'preferences-header', title: "Preferências" },
    {
      id: 4,
      title: "Notificações",
      icon: <Ionicons name="notifications-outline" size={20} color="#666" />,
      type: 'switch',
      value: isNotificationsEnabled,
      action: () => setIsNotificationsEnabled(!isNotificationsEnabled)
    },
    {
      id: 5,
      title: "Login por Biometria",
      icon: <MaterialIcons name="fingerprint" size={20} color="#666" />,
      type: 'switch',
      value: isBiometricEnabled,
      action: () => setIsBiometricEnabled(!isBiometricEnabled)
    },
    
    // Suporte
    { type: 'sectionHeader', id: 'support-header', title: "Suporte" },
    {
      id: 6,
      title: "Ajuda",
      icon: <MaterialIcons name="help-outline" size={20} color="#666" />,
      action: () => navigation.navigate('Help'),
      type: 'navigation'
    },
    {
      id: 7,
      title: "Fale Conosco",
      icon: <MaterialIcons name="headset-mic" size={20} color="#666" />,
      action: () => navigation.navigate('Contact'),
      type: 'navigation'
    },
    
    // Footer
    { type: 'footer', id: 'logout' }
  ];

  const renderItem = ({ item }) => {
    switch (item.type) {
      case 'header':
        return <Perfil saldo="R$ 15.000,00" gastos="R$ -390,00" />;
      
      case 'sectionHeader':
        return <Text style={styles.sectionTitle}>{item.title}</Text>;
      
      case 'navigation':
        return (
          <View style={styles.menuCard}>
            <TouchableOpacity style={styles.menuItem} onPress={item.action}>
              <View style={styles.menuItemLeft}>
                {item.icon}
                <Text style={styles.menuItemText}>{item.title}</Text>
              </View>
              <MaterialIcons name="keyboard-arrow-right" size={24} color="#999" />
            </TouchableOpacity>
          </View>
        );
      
      case 'switch':
        return (
          <View style={styles.menuCard}>
            <View style={styles.menuItem}>
              <View style={styles.menuItemLeft}>
                {item.icon}
                <Text style={styles.menuItemText}>{item.title}</Text>
              </View>
              <Switch
                value={item.value}
                onValueChange={item.action}
                trackColor={{ false: '#767577', true: '#2e7d32' }}
                thumbColor={item.value ? '#f4f3f4' : '#f4f3f4'}
              />
            </View>
          </View>
        );
      
      case 'footer':
        return (
          <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
            <MaterialIcons name="exit-to-app" size={24} color="#FFF" />
            <Text style={styles.logoutText}>Sair</Text>
          </TouchableOpacity>
        );
      
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <Header name="Leonardo Carrilho Macedo" navigation={navigation} />
      
      <FlatList
        style={styles.content}
        data={allMenuItems}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  content: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 14,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#333'
  },
  menuCard: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuItemText: {
    fontSize: 16,
    color: '#333',
  },
  logoutButton: {
    backgroundColor: '#4e0697ff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    marginTop: 20,
    borderRadius: 10,
    gap: 10,
  },
  logoutText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});