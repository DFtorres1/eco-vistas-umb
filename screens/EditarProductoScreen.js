import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';

export default function EditarProductoScreen({ route, navigation }) {
  const { producto } = route.params;
  const [nombre, setNombre] = useState(producto.nombre);
  const [precio, setPrecio] = useState(String(producto.precio));
  const [descripcion, setDescripcion] = useState(producto.descripcion);
  const [cantidad, setCantidad] = useState(String(producto.cantidad));
  const [img, setImg] = useState(producto.img);

  const seleccionarImagen = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: [ImagePicker.MediaType.Images],
      quality: 1,
    });
    if (!result.canceled) {
      setImg(result.assets[0].uri);
    }
  };

  const guardarCambios = async () => {
    try {
      const guardados = await AsyncStorage.getItem('productos');
      let lista = guardados ? JSON.parse(guardados) : [];

      const index = lista.findIndex((p) => p.id === producto.id);
      if (index !== -1) {
        lista[index] = {
          ...lista[index],
          nombre,
          precio: Number(precio),
          descripcion,
          cantidad: Number(cantidad),
          img,
        };
      }

      await AsyncStorage.setItem('productos', JSON.stringify(lista));
      Alert.alert('Cambios guardados', 'El producto ha sido actualizado correctamente.');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'No se pudieron guardar los cambios.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Editar Producto</Text>

      <TouchableOpacity onPress={seleccionarImagen}>
        {img ? (
          <Image source={{ uri: img }} style={styles.image} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text>Seleccionar imagen</Text>
          </View>
        )}
      </TouchableOpacity>

      <Text style={styles.label}>Nombre del producto</Text>
      <TextInput
        style={styles.input}
        placeholder="Nombre del producto"
        value={nombre}
        onChangeText={setNombre}
      />

      <Text style={styles.label}>Precio (COP)</Text>
      <TextInput
        style={styles.input}
        placeholder="Precio"
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Cantidad disponible</Text>
      <TextInput
        style={styles.input}
        placeholder="Cantidad"
        value={cantidad}
        onChangeText={setCantidad}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Descripción del producto"
        value={descripcion}
        onChangeText={setDescripcion}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={guardarCambios}>
        <Text style={styles.buttonText}>Guardar cambios</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f9fafb',
    flexGrow: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    color: '#222',
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    color: '#555',
    marginBottom: 6,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#fff',
    fontSize: 15,
  },
  button: {
    backgroundColor: '#e70000ff', // azul más corporativo
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  image: {
    width: '100%',
    height: 240,
    borderRadius: 10,
    marginBottom: 15,
    resizeMode: 'contain', // evita el zoom o recorte
    backgroundColor: '#f2f2f2',
  },
  imagePlaceholder: {
    width: '100%',
    height: 240,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: '#fff',
  },
});
