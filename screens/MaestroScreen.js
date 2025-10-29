import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

export default function MaestroScreen({ navigation }) {
  const [productos, setProductos] = useState([]);
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');

  const agregarProducto = () => {
    if (!nombre || !precio) return;
    const nuevo = { id: Date.now(), nombre, precio, enviado: false };
    setProductos([...productos, nuevo]);
    setNombre('');
    setPrecio('');
  };

  const irADetalle = (producto) => {
    navigation.navigate('Detalle', { producto });
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.item, item.enviado && styles.enviado]}
      onPress={() => irADetalle(item)}
    >
      <Text style={styles.itemText}>{item.nombre}</Text>
      <Text style={styles.itemPrice}>${item.precio}</Text>
      <Text style={styles.itemStatus}>
        {item.enviado ? '✅ Enviado' : '⏳ Pendiente'}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Agregar nuevo producto</Text>
      <TextInput
        placeholder="Nombre del producto"
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
      />
      <TextInput
        placeholder="Precio"
        style={styles.input}
        keyboardType="numeric"
        value={precio}
        onChangeText={setPrecio}
      />
      <TouchableOpacity style={styles.button} onPress={agregarProducto}>
        <Text style={styles.buttonText}>Agregar</Text>
      </TouchableOpacity>

      <FlatList
        data={productos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>No hay productos aún.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#e70000ff',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: { fontWeight: 'bold', color: '#333' },
  item: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  enviado: { backgroundColor: '#d1ffd1' },
  itemText: { fontSize: 16, fontWeight: 'bold' },
  itemPrice: { color: '#666' },
  itemStatus: { marginTop: 5, fontStyle: 'italic' },
  empty: { textAlign: 'center', marginTop: 20, color: '#aaa' },
});
