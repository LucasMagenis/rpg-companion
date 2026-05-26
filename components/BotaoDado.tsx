import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet
} from 'react-native';

type BotaoDadoProps = {
  dado: number;
  onPress: () => void;
};

export default function BotaoDado({
  dado,
  onPress
}: BotaoDadoProps) {

  return (
    <TouchableOpacity
      style={styles.botao}
      onPress={onPress}
    >
      <Text style={styles.texto}>
        D{dado}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  botao: {
    backgroundColor: '#6D28D9',
    width: 90,
    height: 60,
    borderRadius: 12,

    justifyContent: 'center',
    alignItems: 'center',
  },

  texto: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

});