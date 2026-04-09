import { Background } from "@react-navigation/elements";
import { Text, View, StyleSheet, Pressable, Image } from "react-native";
import { useEffect, useState } from "react";

export default function Index() {
  const [contando, setContando] = useState(false);
  const [tempo, setTempo] = useState(1500);
  
  const minutos = String(Math.floor(tempo / 60)).padStart(2, "0");
  const segundos = String(tempo % 60).padStart(2, "0");

  useEffect(() => {
    let intervalo;

    if(contando && tempo > 0) {
      intervalo = setInterval(() => {
        setTempo((valorAnterior) => valorAnterior - 1);
      }, 1000);
    }
    return () => clearInterval(intervalo);  
  }, [contando, tempo]);
  
  function alternar(){
    setContando(!contando)
  }
  
  return (
    <View style={style.container}>
      <Image source={require('./relogio.png')} style={style.image}/>
      <View style={style.actions}>
        <Text style={style.timer}>
          {minutos}:{segundos}
        </Text>
        <Pressable style={contando ? style.buttonStart : style.button} onPress={alternar}>
          <Text style={contando ? style.textButtonStart : style.textButton}>{contando ? "Parar" : "Começar"}</Text>
        </Pressable>
      </View>
      <View style={style.footer}>
        <Text style={style.textfooter}>Curso de React Native</Text>
        <Text style={style.textfooter}>2026 - Meu App</Text>
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#021123",
    justifyContent:'center',
    alignItems: 'center',
    gap:40
  },
  image:{
    width:400,
    height:400,
    resizeMode:'contain'
  },
  actions:{
    padding:24,
    backgroundColor:'#14448080',
    width:'80%',
    borderRadius:32,
    borderWidth:2,
    borderColor:'#144480',
    gap:32
  },
  timer:{
    fontSize:54,
    color:'#FFF',
    fontWeight:'bold',
    textAlign:'center'
  },
  button:{
    backgroundColor:'#B872FF',
    borderRadius:32,
    padding:8
  },
  buttonStart:{
    backgroundColor:'#df65b0',
    borderRadius:32,
    padding:8
  },
  textButton:{
    textAlign:'center',
    color:'#021123',
    fontSize:18
  },
  textButtonStart:{
    textAlign:'center',
    color:'#FFFFFF',
    fontSize:18,
    fontWeight: 'bold'
  },
  footer:{
    width:'80%'
  },
  textfooter:{
    textAlign:'center',
    color:'#98A0A8',
    fontSize:12.5
  }

})
