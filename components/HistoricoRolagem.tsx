import React from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

type HistoricoProps = {
  dado: number;
  resultado: number;
  timestamp?: string;
};

export default function HistoricoRolagem({
  dado,
  resultado
  , timestamp
}: HistoricoProps) {

  return (
    <View style={styles.container}>

      <Text style={styles.texto}>
        🎲 D{dado} → {resultado}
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
    width: '100%',
  },

  texto: {
    color: '#FFFFFF',
    fontSize: 16,
  }

  ,

  timestamp: {
    color: '#BDBDBD',
    fontSize: 12,
    marginTop: 6,
  }

});