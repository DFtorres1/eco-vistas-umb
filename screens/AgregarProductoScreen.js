import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Alert, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import uuid from 'react-native-uuid';

export default function AgregarProductoScreen({ navigation }) {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [imagen, setImagen] = useState(null);

  const elegirImagen = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });
    if (!result.canceled) {
      setImagen(result.assets[0].uri);
    }
  };

  const guardarProducto = async () => {
    if (!nombre || !precio || !descripcion || !cantidad || !imagen) {
      Alert.alert('Faltan datos', 'Por favor completa todos los campos.');
      return;
    }

    const nuevoProducto = {
      id: uuid.v4(),
      nombre,
      precio: parseFloat(precio),
      descripcion,
      cantidad: parseInt(cantidad),
      img: imagen,
    };

    const guardados = await AsyncStorage.getItem('productos');
    const lista = guardados ? JSON.parse(guardados) : [];
    lista.push(nuevoProducto);
    await AsyncStorage.setItem('productos', JSON.stringify(lista));

    Alert.alert('✅ Guardado', 'Producto agregado correctamente.');
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Agregar Nuevo Producto</Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre del producto"
        value={nombre}
        onChangeText={setNombre}
      />
      <TextInput
        style={styles.input}
        placeholder="Precio"
        keyboardType="numeric"
        value={precio}
        onChangeText={setPrecio}
      />
      <TextInput
        style={styles.input}
        placeholder="Cantidad disponible"
        keyboardType="numeric"
        value={cantidad}
        onChangeText={setCantidad}
      />
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Descripción"
        value={descripcion}
        onChangeText={setDescripcion}
        multiline
      />

      <TouchableOpacity style={styles.imagePicker} onPress={elegirImagen}>
        {imagen ? (
          <Image source={{ uri: imagen }} style={styles.preview} />
        ) : (
          <Text style={styles.imageText}>📸 Seleccionar imagen</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity style={styles.saveButton} onPress={guardarProducto}>
        <Text style={styles.saveText}>Guardar Producto</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  input: {
    backgroundColor: '#f4f4f4',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },
  imagePicker: {
    height: 180,
    backgroundColor: '#eaeaea',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  imageText: { color: '#555' },
  preview: { width: '100%', height: '100%', borderRadius: 10 },
  saveButton: {
    backgroundColor: '#e70000ff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
