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
      <StatusBar style="dark" />

      <Image
        source={{
          uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR32B4URqKjIE9OWLVZoCMdq6lzAONMm-DX5w&s.png",
        }}
        style={styles.logo}
      />

      <Text style={styles.text}>Join Us</Text>

      <Text style={styles.label}>Seu nome</Text>
      <TextInput style={styles.input} placeholder="Digite seu nome" />

      <Text style={styles.label}>Seu email</Text>
      <TextInput style={styles.input} placeholder="Digite seu email" />

      <Text style={styles.label}>Sua senha</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        secureTextEntry
      />

      <View style={styles.labelContainer}>
      <View style={styles.line} />
      <Text style={styles.or}>or</Text>
      <View style={styles.line} />

        </View>

      <View style={styles.socialContainer}>
        <View style={styles.socialBox}>
          <Image
            source={{
              uri: "https://icones.pro/wp-content/uploads/2021/02/google-icone-symbole-logo-png.png",
            }}
            style={styles.socialIcon}
          />
        </View>

        <View style={styles.socialBox}>
          <Image
            source={{
              uri: "https://static.vecteezy.com/system/resources/previews/018/930/476/non_2x/facebook-logo-facebook-icon-transparent-free-png.png",
            }}
            style={styles.socialIcon}
          />
        </View>

        <View style={styles.socialBox}>
          <Image
            source={{
              uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5SKFmNo0R5wd1scbUVDgmFrqC1u5v3vQoHg&s.png",
            }}
            style={styles.socialIcon}
          />
        </View>
      </View>

      <TouchableOpacity style={styles.cadastrarButton}>
        <Text style={styles.cadastrarText}>Cadastrar-se</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff", // azul bem clarinho
    alignItems: "center",
    justifyContent: "center",
  },

  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
    borderRadius: 40,
  },

  text: {
    color: "#0A3D62",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 10,
  },

  label: {
    color: "#0A3D62",
    fontSize: 18,
    marginTop: 15,
  },

  input: {
    height: 40,
    width: 220,
    backgroundColor: "#F2F9FF",
    borderWidth: 1,
    borderColor: "#B6DAF2",
    marginTop: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
  },

  labelContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    gap: 10,
  },

  line: {
    height: 1,
    width: 100,
    backgroundColor: "#B6DAF2",
    marginTop: 20,
  },
  or: {
    color: "#6C7A89",
    fontSize: 16,
    marginTop: 20,
  },

  socialContainer: {
    flexDirection: "row",
    gap: 20,
    marginTop: 20,
  },

  socialBox: {
    width: 55,
    height: 55,
    backgroundColor: "#F2F9FF",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  socialIcon: {
    width: 35,
    height: 35,
    borderRadius: 17,
  },

  cadastrarButton: {
    backgroundColor: "#4DA3FF",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    marginTop: 30,
  },

  cadastrarText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
