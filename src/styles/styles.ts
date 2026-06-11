import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },

  tituloPrincipal: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtitulo: {
    textAlign: 'center',
    marginBottom: 20,
  },

  categorias: {
    marginVertical: 15,
  },

  categoria: {
    backgroundColor: '#ddd',
    padding: 10,
    marginRight: 10,
    borderRadius: 10,
  },

  botao: {
    backgroundColor: '#4CAF50',
    padding: 12,
    alignItems: 'center',
    borderRadius: 10,
    marginBottom: 15,
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },

  contador: {
    textAlign: 'center',
    marginBottom: 15,
    fontSize: 16,
  },
});