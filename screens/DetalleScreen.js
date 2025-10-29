// screens/DetalleScreen.js
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function DetalleScreen({ route, navigation }) {
  const { producto } = route.params;

  return (
    <View style={styles.container}>
      <Image source={{ uri: producto.img }} style={styles.image} />
      
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{producto.nombre}</Text>
        <Text style={styles.price}>${producto.precio.toLocaleString('es-CO')}</Text>
        <Text style={styles.label}>Descripción:</Text>
        <Text style={styles.description}>{producto.descripcion}</Text>
        <Text style={styles.label}>Cantidad disponible:</Text>
        <Text style={styles.stock}>{producto.cantidad}</Text>
      </View>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Envios', { producto })}
        >
          <Text style={styles.buttonText}>Opciones de envío</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('EditarProducto', { producto })}
        >
          <Text style={styles.buttonText}>Editar producto</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Seguimiento', { producto })}
        >
          <Text style={styles.buttonText}>Ver seguimiento</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
    padding: 20,
  },
  image: {
    width: '100%',
    height: 280,
    resizeMode: 'contain',
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  infoContainer: {
    marginTop: 20,
    paddingHorizontal: 5,
  },
  name: {
    fontSize: 22,
    fontWeight: '600',
    color: '#222',
  },
  price: {
    fontSize: 20,
    color: '#e70000ff',
    fontWeight: 'bold',
    marginVertical: 8,
  },
  label: {
    fontSize: 15,
    color: '#555',
    marginTop: 8,
    fontWeight: '500',
  },
  description: {
    fontSize: 15,
    color: '#333',
    marginTop: 3,
    lineHeight: 20,
  },
  stock: {
    fontSize: 15,
    color: '#333',
    marginTop: 3,
  },
  buttonsContainer: {
    marginTop: 25,
  },
  button: {
    backgroundColor: '#e70000ff',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});
