import { StatusBar } from "expo-status-bar";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Imagem de login mais moderna e leve */}
      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/5087/5087579.png",
        }}
        style={styles.logo}
      />

      <Text style={styles.text}>Join Us</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Seu nome</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Digite seu nome" 
          placeholderTextColor="#64748B" 
        />

        <Text style={styles.label}>Seu email</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Digite seu email" 
          placeholderTextColor="#64748B"
          keyboardType="email-address"
        />

        <Text style={styles.label}>Sua senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#64748B"
          secureTextEntry
        />
      </View>

      <View style={styles.labelContainer}>
        <View style={styles.line} />
        <Text style={styles.or}>ou entre com</Text>
        <View style={styles.line} />
      </View>

      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialBox}>
          <Image
            source={{
              uri: "https://cdn1.iconfinder.com/data/icons/google-s-logo/150/Google_Icons-09-512.png",
            }}
            style={styles.socialIcon}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBox}>
          <Image
            source={{
              uri: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Facebook_Logo_2023.png/600px-Facebook_Logo_2023.png",
            }}
            style={styles.socialIcon}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBox}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/25/25231.png",
            }}
            style={[styles.socialIcon, { tintColor: '#FFF' }]} // Github ícone branco
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.cadastrarButton}>
        <Text style={styles.cadastrarText}>Criar Conta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  logo: {
    width: 100,
    height: 100,
    marginBottom: 10,
    tintColor: "#38BDF8", // Deixa o ícone no tom de azul do tema
  },

  text: {
    color: "#F8FAFC",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  form: {
    width: "100%",
    alignItems: "center",
  },

  label: {
    color: "#94A3B8",
    fontSize: 14,
    alignSelf: "flex-start",
    marginLeft: "12%",
    marginTop: 15,
    fontWeight: "500",
  },

  input: {
    height: 50,
    width: "80%",
    backgroundColor: "#1E293B",
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#334155",
    marginTop: 5,
    paddingHorizontal: 15,
    borderRadius: 12,
  },

  labelContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 35,
    gap: 10,
  },

  line: {
    height: 1,
    flex: 0.2,
    backgroundColor: "#334155",
  },

  or: {
    color: "#64748B",
    fontSize: 14,
  },

  socialContainer: {
    flexDirection: "row",
    gap: 15,
    marginTop: 20,
  },

  socialBox: {
    width: 55,
    height: 55,
    backgroundColor: "#1E293B",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },

  socialIcon: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },

  cadastrarButton: {
    backgroundColor: "#38BDF8",
    paddingVertical: 15,
    width: "80%",
    borderRadius: 12,
    marginTop: 40,
    alignItems: "center",
  },

  cadastrarText: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "bold",
  },
});