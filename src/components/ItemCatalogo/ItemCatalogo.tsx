import { View, Text, StyleSheet } from 'react-native';

type Props = {
  titulo: string;
  autor: string;
  categoria: string;
};

export default function ItemCatalogo({
  titulo,
  autor,
  categoria,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>{titulo}</Text>
      <Text>Autor: {autor}</Text>
      <Text>Categoria: {categoria}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },

  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});