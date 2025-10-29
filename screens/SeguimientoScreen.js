// screens/SeguimientoScreen.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function SeguimientoScreen({ route }) {
  const { producto } = route.params;
  const [estado, setEstado] = useState(1); // 1 = Preparando, 2 = En camino, 3 = Entregado

  const avanzarEstado = () => {
    if (estado < 3) setEstado(estado + 1);
  };

  const obtenerEstadoTexto = () => {
    switch (estado) {
      case 1:
        return 'Preparando el pedido';
      case 2:
        return 'En camino';
      case 3:
        return 'Entregado';
      default:
        return '';
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seguimiento del Pedido</Text>
      <Text style={styles.producto}>{producto.nombre}</Text>

      <View style={styles.timeline}>
        <View style={[styles.step, estado >= 1 && styles.activeStep]}>
          <Text style={styles.stepText}>Preparando</Text>
        </View>
        <View style={[styles.step, estado >= 2 && styles.activeStep]}>
          <Text style={styles.stepText}>En camino</Text>
        </View>
        <View style={[styles.step, estado >= 3 && styles.activeStep]}>
          <Text style={styles.stepText}>Entregado</Text>
        </View>
      </View>

      <Text style={styles.estadoActual}>{obtenerEstadoTexto()}</Text>

      {estado < 3 && (
        <TouchableOpacity style={styles.button} onPress={avanzarEstado}>
          <Text style={styles.buttonText}>Avanzar estado</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA', padding: 20 },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 10, color: '#222' },
  producto: { fontSize: 18, color: '#555', marginBottom: 20 },
  timeline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 30,
  },
  step: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderColor: '#ccc',
  },
  activeStep: {
    borderColor: '#e70000ff',
  },
  stepText: {
    fontSize: 16,
    color: '#555',
  },
  estadoActual: {
    textAlign: 'center',
    fontSize: 16,
    color: '#e70000ff',
    fontWeight: '600',
    marginBottom: 25,
  },
  button: {
    backgroundColor: '#e70000ff',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    alignSelf: 'center',
    width: '70%',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
