import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, TextInput, Image } from "react-native";
import styles from "./css/style";
import { Link } from "expo-router";
import Formfield from "./components/formefield";

export default function Login() {
  return (
    <View style={styles.container}>
      <View>
        <Image
          style={styles.img}
          source={require("../assets/sesisenai.png")}
        ></Image>
      </View>
      <View style={styles.form}>
        <Formfield label="Login" placeholder="Insira o email" secure={true}></Formfield>
        <Formfield label="Senha" placeholder="Insira a senha" secure={true}></Formfield> 

        <View style={styles.contBaixo}>
          <View style={styles.baixo}>
            <Link href={"/cadastro"} style={styles.direita}>
              Cadastrar
            </Link>
            <Link href={"/esqueciSenha"} style={styles.direita}>
              Esqueci a senha
            </Link>
          </View>
        </View>
      </View>
      <View>
        <Link href={""} style={styles.botao}>
          <View style={styles.btn}>
            <Text style={styles.entrar}>ENTRAR</Text>
          </View>
        </Link>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}
  },
});