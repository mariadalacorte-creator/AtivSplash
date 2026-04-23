import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Painel do Aluno</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.welcome}>Olá! Bem-vindo ao sistema.</Text>
        

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Suas Atividades</Text>
          <Text>Você não possui pendências para hoje.</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.exitButton} onPress={() => router.replace('/')}>
        <Text style={styles.exitText}>Sair</Text>
      </TouchableOpacity>
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f1f1',
  },
  header: {
    backgroundColor: '#3F51B5',
    paddingTop: 60,
    paddingBottom: 20,
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  welcome: {
    fontSize: 18,
    marginBottom: 20,
    color: '#333',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 5,
    borderLeftColor: '#3F51B5',
    elevation: 2,
  },
  cardTitle: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  exitButton: {
    margin: 20,
    alignItems: 'center',
    padding: 10,
  },
  exitText: {
    color: 'red',
    fontWeight: '500',
  }
});