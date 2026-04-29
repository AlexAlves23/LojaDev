import { useRouter } from 'expo-router';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';

export default function LoginScreen() {

  const router = useRouter();

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>LojaDev</Text>
      </View>

      <Text style={styles.title}>Bem-vindo á LojaDev</Text>

      <TextInput
        placeholder="E-mail"
        keyboardType="email-address"
        style={styles.input}
      />

      <TextInput
        placeholder="Senha"
        secureTextEntry={true}
        style={styles.input}
      />

      <Text style={styles.link}>Esqueceu a senha?</Text>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => router.push('/home')}
      >
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <Text style={styles.link}>Cadastre-se</Text>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  logoContainer: {
  alignItems: 'center',
  marginTop: 60,
  marginBottom: 20
},
  logo: {
    fontSize: 30
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 20
  },
  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
    borderRadius: 5
  },
  button: {
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10
  },
  buttonText: {
    color: '#fff'
  },
  link: {
    textAlign: 'center',
    marginTop: 10,
    color: 'blue'
  }
});