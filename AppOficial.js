import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  useColorScheme,
} from "react-native";

const lightTheme = {
  background: "#f0f0f0", // fundo principal
  card: "#ffffff", // cor dos cards
  text: "#212121", // cor principal do texto
  label: "#555", // cor de labels (ex: rótulos de input)
  border: "#ccc", // cor de bordas
  buttonPrimary: "#007bff", // azul dos botões principais
  buttonDanger: "#dc3545", // vermelho dos botões de limpar
  result: "#007bff", // azul para destacar resultados
  infoBg: "#ffffff", // fundo da área de cotações
  infoBorder: "#eee", // borda da área de cotações
};

const darkTheme = {
  background: "#121212", // fundo principal escuro
  card: "#1e1e1e", // cards levemente mais claros
  text: "#f5f5f5", // texto principal claro
  label: "#aaaaaa", // labels mais suaves
  border: "#444", // bordas discretas
  buttonPrimary: "#3399ff", // azul mais suave no dark
  buttonDanger: "#ff4d4d", // vermelho mais vivo no dark
  result: "#66ccff", // azul de destaque nos resultados
  infoBg: "#1e1e1e", // fundo da área de cotações
  infoBorder: "#333", // borda da área de cotações
};

export default function App() {
  const [valorDigitado, setValorDigitado] = useState("");
  const [valorResultado, setValorResultado] = useState(0);


  const handleClear = () => {
    setValorDigitado("");
    setValorResultado(0);
  };

  
  const handlePress = (valor) => {
    setValorDigitado((anterior) => anterior + valor)
  };

 
  const igual = () => {
    try {
      const calcResult = eval(valorDigitado);
      setResultado(valorDigitado);
      setValorDigitado(calcResult.toString());
    } catch (error) {
      setResultado('Erro');
    }
  };
  
  const handleChange = (text) => {
    const cleanedText = text.replace(/[^0-9.]/g, "");
    setValorDigitado(cleanedText);
    setValorResultado(false);
  };
  
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? darkTheme : lightTheme;
  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.resultText}>{valorDigitado}</Text>
        <Text style={styles.inputText}>{valorResultado}</Text>
      </View>
      

      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholderTextColor={scheme === "dark" ? "#aaa" : "#888"}
        />
      </View>


      <View style={styles.row}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}  onPress={() => handlePress(' + ')}>
            {" "}
            +{" "}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}  onPress={() => handlePress(' - ')}>
            {" "}
            -{" "}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={() => handlePress(' × ')}>
            {" "}
            × {" "}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={() => handlePress(' % ')}>
            {" "}
            %{" "}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={() => handlePress(' ÷ ')}>
            {" "}
            ÷{" "}
          </Text>
        </TouchableOpacity>

        
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={handleClear}>
            {" "}
            c{" "}
          </Text>
        </TouchableOpacity>



        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={() => handlePress('1')}>
            {" "}
            1{" "}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={() => handlePress('2')}>
            {" "}
            2{" "}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={() => handlePress('3')}>
            {" "}
            3{" "}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={() => handlePress('4')}>
            {" "}
            4{" "}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={() => handlePress('5')}>
            {" "}
            5{" "}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={() => handlePress('6')}>
            {" "}
            6{" "}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={() => handlePress('7')}>
            {" "}
            7{" "}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={() => handlePress('8')}>
            {" "}
            8{" "}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={() => handlePress('9')}>
            {" "}
            9{" "}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={() => handlePress('0')}>
            {" "}
            0{" "}
          </Text>
        </TouchableOpacity>

        
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}  onPress={() => handlePress(' = ')}>
            {" "}
            ={" "}
          </Text>
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholderTextColor={scheme === "dark" ? "#aaa" : "#888"}
        />
      </View>
    </View>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
      padding: 20, 
      justifyContent: "center", 
    },
    button: {
      paddingVertical: 20,
      paddingHorizontal: 20,
      borderRadius: 60,
      alignItems: "center",
      flexDirection: "row",
      marginHorizontal: 5,
      backgroundColor: theme.buttonPrimary,
      marginBottom: 9,
    },
    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: 10,
    },
    buttonText: {
      color: "#000",
      fontSize: 16,
      fontWeight: "bold",
    },
    displayText: {
      backgroundColor: theme.card,
      borderRadius: 20,
      padding: 50,
      marginBottom: 50,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 5,
    },
    resetButton: {
      backgroundColor: theme.card,
      marginTop: 5,
      width: "60%",
    },
    resultText:{
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 8,
      padding: 19,
      fontSize: 20,
      textAlign: "right",
      color: theme.text,
    },
    inputText:{
      fontSize: 24,
      color: "#aaa",
      fontWeight:"bold",
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 8,
      padding: 9,
      fontSize: 28,
      textAlign: "right",
      color: theme.text,
    },
  });
