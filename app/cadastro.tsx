import { StatusBar } from "expo-status-bar";
import { Text, View, TextInput, Image } from "react-native";
import styles from "./css/style";
import { Link } from "expo-router";

export default function Cadastro() {
  return (
    <View style={styles.container}>
      <View>
        <Image
          style={styles.img}
          source={require("../assets/sesisenai.png")}
        />
      </View>

      <View style={styles.form}>
        <Text style={styles.esquerda}>Nome</Text>
        <TextInput placeholder="Insira seu nome" style={styles.input} />

        <Text style={styles.esquerda}>Email</Text>
        <TextInput placeholder="Insira seu email" style={styles.input} />

        <Text style={styles.esquerda}>Senha</Text>
        <TextInput placeholder="Crie uma senha" style={styles.input} />

        <View style={styles.contBaixo}>
          <View style={styles.baixo}>
            <Link href={"/login"} style={styles.direita}>
              Voltar para login
            </Link>
          </View>
        </View>
      </View>

      <View>
        <Link href={""} style={styles.botao}>
          <View style={styles.btn}>
            <Text style={styles.entrar}>CADASTRAR</Text>
          </View>
        </Link>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}