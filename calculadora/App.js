import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [visor, setVisor] = useState('0');
  const [numero1, setNumero1] = useState(null);
  const [operacao, setOperacao] = useState(null);
  const [novoNumero, setNovoNumero] = useState(false);

  function pressionarNumero(num) {
    if (novoNumero) {
      setVisor(String(num));
      setNovoNumero(false);
    } else {
      setVisor(visor === '0' ? String(num) : visor + num);
    }
  }

  function pressionarOperacao(op) {
    setNumero1(parseFloat(visor));
    setOperacao(op);
    setNovoNumero(true);
  }

  function calcular() {
    if (numero1 === null || operacao === null) return;
    const n2 = parseFloat(visor);
    let resultado = 0;
    if (operacao === '+') resultado = numero1 + n2;
    if (operacao === '-') resultado = numero1 - n2;
    if (operacao === 'x') resultado = numero1 * n2;
    if (operacao === '/') resultado = n2 !== 0 ? numero1 / n2 : 'Erro';
    setVisor(String(resultado));
    setNumero1(null);
    setOperacao(null);
    setNovoNumero(false);
  }

  function limpar() {
    setVisor('0');
    setNumero1(null);
    setOperacao(null);
    setNovoNumero(false);
  }

  function Botao({ label, onPress, tipo }) {
    const estilosBotao = [
      styles.botao,
      tipo === 'operacao' && styles.botaoOperacao,
      tipo === 'igual' && styles.botaoIgual,
      tipo === 'limpar' && styles.botaoLimpar,
    ];
    return (
      <TouchableOpacity style={estilosBotao} onPress={onPress}>
        <Text style={styles.textoBotao}>{label}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.visor}>
        <Text style={styles.textoVisor} numberOfLines={1} adjustsFontSizeToFit>
          {visor}
        </Text>
      </View>

      <View style={styles.linha}>
        <Botao label='C' onPress={limpar} tipo='limpar' />
        <Botao label='+/-' onPress={() => setVisor(String(parseFloat(visor) * -1))} tipo='operacao' />
        <Botao label='%' onPress={() => setVisor(String(parseFloat(visor) / 100))} tipo='operacao' />
        <Botao label='/' onPress={() => pressionarOperacao('/')} tipo='operacao' />
      </View>

      <View style={styles.linha}>
        <Botao label='7' onPress={() => pressionarNumero('7')} />
        <Botao label='8' onPress={() => pressionarNumero('8')} />
        <Botao label='9' onPress={() => pressionarNumero('9')} />
        <Botao label='x' onPress={() => pressionarOperacao('x')} tipo='operacao' />
      </View>

      <View style={styles.linha}>
        <Botao label='4' onPress={() => pressionarNumero('4')} />
        <Botao label='5' onPress={() => pressionarNumero('5')} />
        <Botao label='6' onPress={() => pressionarNumero('6')} />
        <Botao label='-' onPress={() => pressionarOperacao('-')} tipo='operacao' />
      </View>

      <View style={styles.linha}>
        <Botao label='1' onPress={() => pressionarNumero('1')} />
        <Botao label='2' onPress={() => pressionarNumero('2')} />
        <Botao label='3' onPress={() => pressionarNumero('3')} />
        <Botao label='+' onPress={() => pressionarOperacao('+')} tipo='operacao' />
      </View>

      <View style={styles.linha}>
        <Botao label='0' onPress={() => pressionarNumero('0')} />
        <Botao label='.' onPress={() => { if (!visor.includes('.')) setVisor(visor + '.'); }} />
        <Botao label='=' onPress={calcular} tipo='igual' />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAB6C1',
    justifyContent: 'flex-end',
    paddingBottom: 30,
  },
  visor: {
    alignItems: 'flex-end',
    paddingHorizontal: 24,
    paddingVertical: 20,
    marginBottom: 10,
  },
  textoVisor: {
    color: '#FFFFFF',
    fontSize: 72,
    fontWeight: '200',
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginVertical: 6,
  },
  botao: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#D18E9B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoOperacao: { backgroundColor: '#B87281' },
  botaoIgual: { backgroundColor: '#A35D6D' },
  botaoLimpar: { backgroundColor: '#A35D6D' },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '400',
  },
});
