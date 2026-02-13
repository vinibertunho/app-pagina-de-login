import { StatusBar } from "expo-status-bar";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function App() {
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <StatusBar style="light" />

        {/* Logo Central */}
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
            autoCapitalize="none"
          />

          <Text style={styles.label}>Sua senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            placeholderTextColor="#64748B"
            secureTextEntry
          />
        </View>

        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.orText}>ou entre com</Text>
          <View style={styles.line} />
        </View>

        <View style={styles.socialContainer}>
          {/* Google */}
          <TouchableOpacity style={styles.socialBox}>
            <Image
              source={{
                uri: "https://cdn1.iconfinder.com/data/icons/google-s-logo/150/Google_Icons-09-512.png",
              }}
              style={styles.socialIcon}
            />
          </TouchableOpacity>

          {/* Facebook - LINK CORRIGIDO */}
          <TouchableOpacity style={styles.socialBox}>
            <Image
              source={{
                uri: "https://static.vecteezy.com/system/resources/previews/018/930/702/non_2x/facebook-logo-facebook-icon-transparent-free-png.png",
              }}
              style={styles.socialIcon}
            />
          </TouchableOpacity>

          {/* Github */}
          <TouchableOpacity style={styles.socialBox}>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/25/25231.png",
              }}
              style={[styles.socialIcon, { tintColor: '#FFF' }]} 
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.cadastrarButton}>
          <Text style={styles.cadastrarText}>Criar Conta</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
    paddingVertical: 50,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 10,
    tintColor: "#38BDF8",
  },
  text: {
    color: "#F8FAFC",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
  },
  form: {
    width: "100%",
  },
  label: {
    color: "#94A3B8",
    fontSize: 14,
    marginTop: 15,
    fontWeight: "500",
    marginBottom: 5,
  },
  input: {
    height: 55,
    width: "100%",
    backgroundColor: "#1E293B",
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#334155",
    paddingHorizontal: 15,
    borderRadius: 12,
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 40,
    width: "100%",
  },
  line: {
    height: 1,
    flex: 1,
    backgroundColor: "#334155",
  },
  orText: {
    color: "#64748B",
    fontSize: 14,
    paddingHorizontal: 10,
  },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginTop: 25,
  },
  socialBox: {
    width: 60,
    height: 60,
    backgroundColor: "#1E293B",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },
  socialIcon: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  cadastrarButton: {
    backgroundColor: "#38BDF8",
    height: 55,
    width: "100%",
    borderRadius: 12,
    marginTop: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  cadastrarText: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "bold",
  },
});