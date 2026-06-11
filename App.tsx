import React, { useState } from 'react';
import { View, Text, FlatList, ScrollView, Pressable, StyleSheet } from 'react-native';

import ItemCatalogo from './src/components/ItemCatalogo/ItemCatalogo';
import { styles } from './src/styles/styles';

type Livro = {
  id: string;
  titulo: string;
  autor: string;
  categoria: string;
};

export default function App() {
 const [mostrarLivros, setMostrarLivros] = useState(true);

  const livros: Livro[] = [
    {
      id: '1',
      titulo: 'Bíblia Sagrada',
      autor: 'Diversos autores',
      categoria: 'Religioso',
    },

    {
      id: '2',
      titulo: 'O Pequeno Príncipe',
      autor: 'Antoine de Saint-Exupéry',
      categoria: 'Infantil',
    },

    {
      id: '3',
      titulo: 'Sítio do Picapau Amarelo',
      autor: 'Monteiro Lobato',
      categoria: 'Infantil',
    },

    {
      id: '4',
      titulo: 'Percy Jackson e o Ladrão de Raios',
      autor: 'Rick Riordan',
      categoria: 'Fantasia',
    },

    {
      id: '5',
      titulo: 'Harry Potter e a Pedra Filosofal',
      autor: 'J. K.',
      categoria: 'Fantasia',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.tituloPrincipal}>
        Catálogo de Livros
      </Text>

      <Text style={styles.subtitulo}>
        Livros recomendados para estudo e leitura.
      </Text>
      <Pressable
        style={styles.botao}
         onPress={() => setMostrarLivros(!mostrarLivros)}
           >
       <Text style={styles.textoBotao}>
        {mostrarLivros ? 'Ocultar Livros' : 'Mostrar Livros'}
       </Text>
         </Pressable>

         <Text style={styles.subtitulo}>
              {mostrarLivros
            ? 'Lista de livros visível'
            : 'Lista de livros oculta'}
       </Text>

   
      <ScrollView
        horizontal
        style={styles.categorias}
        showsHorizontalScrollIndicator={false}
      >
        <Text style={styles.categoria}>Romance</Text>
        <Text style={styles.categoria}>Tecnologia</Text>
        <Text style={styles.categoria}>Ficção</Text>
        <Text style={styles.categoria}>Finanças</Text>
        <Text style={styles.categoria}>Infantil</Text>
      </ScrollView>

    {mostrarLivros && (
  <FlatList
    data={livros}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => (
      <ItemCatalogo
        titulo={item.titulo}
        autor={item.autor}
        categoria={item.categoria}
      />
    )}
  />
)}
    </View>
  );
}