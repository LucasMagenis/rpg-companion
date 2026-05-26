import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

import BotaoDado from "./components/BotaoDado";
import HistoricoRolagem from "./components/HistoricoRolagem";
import HistoricoExpressao from "./components/HistoricoExpressao";
import { rolarDado, rolarExpressao, ResultadoExpressao } from "./services/dadoService";

type HistoricoItem = {
  dado: number;
  resultado: number;
  timestamp?: string;
};

type HistoricoExpressao = {
  expressao: string;
  resultadoExpressao: ResultadoExpressao;
  timestamp?: string;
};

export default function App() {
  const dados = [4, 6, 8, 10, 12, 20, 100];

  const [resultado, setResultado] = useState<number | null>(null);
  const [dadoAtual, setDadoAtual] = useState<number | null>(null);

  const [historico, setHistorico] = useState<HistoricoItem[]>([]);
  
  const [inputExpressao, setInputExpressao] = useState<string>('');
  const [resultadoExpressao, setResultadoExpressao] = useState<ResultadoExpressao | null>(null);
  const [historicoExpressoes, setHistoricoExpressoes] = useState<HistoricoExpressao[]>([]);

  const STORAGE_KEY = '@historico_rolagens';
  const STORAGE_KEY_EXPRESSOES = '@historico_expressoes';

  useEffect(() => {
    async function carregarHistorico() {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) {
          const dados: HistoricoItem[] = JSON.parse(json);
          setHistorico(dados);
        }
        
        const jsonExpressoes = await AsyncStorage.getItem(STORAGE_KEY_EXPRESSOES);
        if (jsonExpressoes) {
          const dados: HistoricoExpressao[] = JSON.parse(jsonExpressoes);
          setHistoricoExpressoes(dados);
        }
      } catch (e) {
        console.warn('Erro ao carregar histórico:', e);
      }
    }

    carregarHistorico();
  }, []);

  useEffect(() => {
    async function salvar() {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(historico));
        await AsyncStorage.setItem(STORAGE_KEY_EXPRESSOES, JSON.stringify(historicoExpressoes));
      } catch (e) {
        console.warn('Erro ao salvar histórico:', e);
      }
    }

    salvar();
  }, [historico, historicoExpressoes]);

  function executarRolagem(lados: number) {
    const resultadoRolagem = rolarDado(lados);

    setResultado(resultadoRolagem);
    setDadoAtual(lados);

    setHistorico((anterior) => [
      {
        dado: lados,
        resultado: resultadoRolagem,
      },
      ...anterior,
    ]);
  }

  function executarRolagemExpressao() {
    if (!inputExpressao.trim()) {
      return;
    }

    const resultado = rolarExpressao(inputExpressao);
    
    if (resultado) {
      setResultadoExpressao(resultado);
      
      setHistoricoExpressoes((anterior) => [
        {
          expressao: inputExpressao,
          resultadoExpressao: resultado,
          timestamp: new Date().toISOString(),
        },
        ...anterior,
      ]);
      
      setInputExpressao('');
    }
  }

  async function limparHistorico() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setHistorico([]);
    } catch (e) {
      console.warn('Erro ao limpar histórico:', e);
    }
  }

  async function limparHistoricoExpressoes() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY_EXPRESSOES);
      setHistoricoExpressoes([]);
    } catch (e) {
      console.warn('Erro ao limpar histórico de expressões:', e);
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.titulo}>🎲 RPG Companion</Text>

      <Text style={styles.subtitulo}>Escolha um dado</Text>

      <View style={styles.areaDados}>
        {dados.map((dado) => (
          <BotaoDado
            key={dado}
            dado={dado}
            onPress={() => executarRolagem(dado)}
          />
        ))}
      </View>

      {resultado !== null && (
        <View style={styles.resultadoContainer}>
          <Text style={styles.resultadoTitulo}>🎲 D{dadoAtual}</Text>

          <Text style={styles.resultado}>{resultado}</Text>
        </View>
      )}

      <View style={styles.secaoExpressao}>
        <Text style={styles.tituloSecao}>Rolar Expressão</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Ex: 2D6+3"
          placeholderTextColor="#888"
          value={inputExpressao}
          onChangeText={setInputExpressao}
        />
        
        <TouchableOpacity 
          style={styles.botoaoRolarExpressao} 
          onPress={executarRolagemExpressao}
        >
          <Text style={styles.textoBotaoExpressao}>Rolar</Text>
        </TouchableOpacity>

        {resultadoExpressao && (
          <View style={styles.resultadoExpressaoContainer}>
            <Text style={styles.resultadoExprTitulo}>
              {inputExpressao || resultadoExpressao.quantidade}D{resultadoExpressao.lados}{resultadoExpressao.modificador !== 0 ? (resultadoExpressao.modificador > 0 ? '+' : '') + resultadoExpressao.modificador : ''}
            </Text>
            
            <Text style={styles.resultadosIndividuais}>
              [{resultadoExpressao.resultados.join(', ')}]
            </Text>
            
            {resultadoExpressao.modificador !== 0 && (
              <Text style={styles.modificador}>
                {resultadoExpressao.modificador > 0 ? '+' : ''}{resultadoExpressao.modificador}
              </Text>
            )}
            
            <Text style={styles.totalExpressao}>{resultadoExpressao.total}</Text>
          </View>
        )}
      </View>

      <View style={styles.historicoHeader}>
        <Text style={styles.tituloHistorico}>Histórico</Text>

        <TouchableOpacity style={styles.limparBotao} onPress={limparHistorico}>
          <Text style={styles.limparTexto}>Limpar</Text>
        </TouchableOpacity>
      </View>

      {historico.map((item, index) => (
        <HistoricoRolagem
          key={index}
          dado={item.dado}
          resultado={item.resultado}
          timestamp={item.timestamp}
        />
      ))}

      {historicoExpressoes.length > 0 && (
        <>
          <View style={styles.historicoExpressaoHeader}>
            <Text style={styles.tituloHistoricoExpressao}>Histórico de Expressões</Text>

            <TouchableOpacity style={styles.limparBotao} onPress={limparHistoricoExpressoes}>
              <Text style={styles.limparTexto}>Limpar</Text>
            </TouchableOpacity>
          </View>

          {historicoExpressoes.map((item, index) => (
            <HistoricoExpressao
              key={index}
              expressao={item.expressao}
              resultado={item.resultadoExpressao}
              timestamp={item.timestamp}
            />
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },

  content: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 50,
    minHeight: "100%",
  },

  titulo: {
    color: "#F4C542",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
  },

  subtitulo: {
    color: "#FFFFFF",
    fontSize: 18,
    marginBottom: 30,
  },

  areaDados: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
  },

  resultadoContainer: {
    marginTop: 30,
    alignItems: "center",
  },

  resultadoTitulo: {
    color: "#FFFFFF",
    fontSize: 20,
  },

  resultado: {
    color: "#F4C542",
    fontSize: 50,
    fontWeight: "bold",
  },

  tituloHistorico: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 15,
    alignSelf: "flex-start",
  },
  historicoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },

  historicoExpressaoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 30,
    marginBottom: 15,
  },

  tituloHistoricoExpressao: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
    alignSelf: "flex-start",
  },
  limparBotao: {
    backgroundColor: "#F4C542",
    padding: 10,
    borderRadius: 5,
  },
  limparTexto: {
    color: "#121212",
    fontWeight: "bold",
  },

  secaoExpressao: {
    marginTop: 30,
    marginBottom: 20,
  },

  tituloSecao: {
    color: "#F4C542",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },

  input: {
    backgroundColor: "#1E1E1E",
    borderColor: "#6D28D9",
    borderWidth: 2,
    borderRadius: 8,
    color: "#FFFFFF",
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 10,
  },

  botoaoRolarExpressao: {
    backgroundColor: "#6D28D9",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },

  textoBotaoExpressao: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  resultadoExpressaoContainer: {
    backgroundColor: "#1E1E1E",
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#F4C542",
  },

  resultadoExprTitulo: {
    color: "#F4C542",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  resultadosIndividuais: {
    color: "#FFFFFF",
    fontSize: 14,
    marginBottom: 8,
  },

  modificador: {
    color: "#6D28D9",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
  },

  totalExpressao: {
    color: "#F4C542",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 10,
  },
});
