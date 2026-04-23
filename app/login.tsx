import { Link, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Text, View, TextInput, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function Login() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image 
          source={require("./assets/sesisenai.png")} 
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>LOGIN:</Text>
        <TextInput placeholder="Insira seu CPF" style={styles.input} keyboardType="numeric" />

        <Text style={styles.label}>SENHA:</Text>
        <TextInput placeholder="Insira sua senha" style={styles.input} secureTextEntry={true} />

        <View style={styles.linkContainer}>
          <Link href="/cadastro" style={styles.linkText}>cadastrar</Link>
          <Link href="/recuperar" style={styles.linkText}>esqueci a senha</Link>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => router.push('/home')} // Nome do seu arquivo da home
      >
        <Text style={styles.buttonText}>ENTRAR</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 40,
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  logo: {
    width: '100%',
    height: 80,
  },
  inputGroup: {
    width: '100%',
    marginBottom: 50,
  },
  label: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
    marginTop: 15,
  },
  input: {
    width: '100%',
    height: 45,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 10,
    borderRadius: 2,
    backgroundColor: '#fff',
  },
  linkContainer: {
    alignItems: 'flex-end',
    marginTop: 10,
  },
  linkText: {
    color: '#7B2CBF', // Roxo da imagem
    fontSize: 14,
    marginBottom: 4,
  },
  button: {
    backgroundColor: '#3F51B5', // Azul SESI/SENAI
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});