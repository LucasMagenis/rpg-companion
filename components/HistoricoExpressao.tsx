import React from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';
import { ResultadoExpressao } from '../services/dadoService';

type HistoricoExpressaoProps = {
  expressao: string;
  resultado: ResultadoExpressao;
  timestamp?: string;
};

export default function HistoricoExpressao({
  expressao,
  resultado,
  timestamp,
}: HistoricoExpressaoProps) {

  return (
    <View style={styles.container}>
      <Text style={styles.expressao}>
        {expressao}
      </Text>

      <Text style={styles.resultados}>
        [{resultado.resultados.join(', ')}] {resultado.modificador !== 0 ? (resultado.modificador > 0 ? '+' : '') + resultado.modificador : ''} = {resultado.total}
      </Text>

      {timestamp ? (
        <Text style={styles.timestamp}>
          {new Date(timestamp).toLocaleString()}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    backgroundColor: '#1E1E1E',
    padding: 12,
    marginBottom: 8,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#6D28D9',
    width: '100%',
  },

  expressao: {
    color: '#F4C542',
    fontSize: 16,
    fontWeight: 'bold',
  },

  resultados: {
    color: '#FFFFFF',
    fontSize: 14,
    marginTop: 6,
  },

  timestamp: {
    color: '#BDBDBD',
    fontSize: 12,
    marginTop: 6,
  }

});
