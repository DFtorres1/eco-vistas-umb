// screens/EnviosScreen.js
import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function EnviosScreen({ route, navigation }) {
  const { producto } = route.params || {};
  const [opcionSeleccionada, setOpcionSeleccionada] = useState(null);

  const opcionesEnvio = [
    { id: 1, titulo: 'Envío estándar', detalle: 'Entrega en 3 a 5 días hábiles', costo: 10000 },
    { id: 2, titulo: 'Envío exprés', detalle: 'Entrega en 24 horas', costo: 18000 },
    { id: 3, titulo: 'Pago contraentrega', detalle: 'Pago al recibir el producto (5% adicional)', costo: producto ? producto.precio * 0.05 : 0 },
  ];

  // Calcular el total con IVA y envío
  const total = useMemo(() => {
    if (!producto || !opcionSeleccionada) return 0;
    const subtotal = producto.precio;
    const iva = subtotal * 0.19;
    const envio = opcionesEnvio.find((o) => o.id === opcionSeleccionada)?.costo || 0;
    return subtotal + iva + envio;
  }, [producto, opcionSeleccionada]);

const confirmarEnvio = async () => {
  if (!opcionSeleccionada) {
    Alert.alert('Seleccione una opción de envío');
    return;
  }

  const opcion = opcionesEnvio.find((o) => o.id === opcionSeleccionada);
  const nuevoPedido = {
    id: Date.now(),
    producto: producto?.nombre || 'Producto sin nombre',
    precio: producto?.precio || 0,
    envio: opcion.titulo,
    total,
    estado: 'En preparación',
    fecha: new Date().toLocaleString(),
  };

  try {
    const pedidosGuardados = await AsyncStorage.getItem('pedidos');
    const pedidos = pedidosGuardados ? JSON.parse(pedidosGuardados) : [];
    pedidos.push(nuevoPedido);
    await AsyncStorage.setItem('pedidos', JSON.stringify(pedidos));

    Alert.alert(
      'Pedido confirmado',
      `Tu pedido con ${opcion.titulo} ha sido guardado.\n\nTotal: $${total.toLocaleString('es-CO')}`,
      [{ text: 'Ver mis pedidos', onPress: () => navigation.navigate('Pedidos') }]
    );
  } catch (error) {
    console.error(error);
    Alert.alert('Error', 'No se pudo guardar el pedido.');
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Opciones de envío</Text>

      {opcionesEnvio.map((opcion) => (
        <TouchableOpacity
          key={opcion.id}
          style={[
            styles.card,
            opcionSeleccionada === opcion.id && styles.cardSeleccionada,
          ]}
          onPress={() => setOpcionSeleccionada(opcion.id)}
        >
          <Text style={styles.optionTitle}>{opcion.titulo}</Text>
          <Text style={styles.optionText}>{opcion.detalle}</Text>
          <Text style={styles.optionCost}>
            Costo: ${opcion.costo.toLocaleString('es-CO')}
          </Text>
        </TouchableOpacity>
      ))}

      {opcionSeleccionada && (
        <View style={styles.resumen}>
          <Text style={styles.resumenText}>
            Subtotal: ${producto.precio.toLocaleString('es-CO')}
          </Text>
          <Text style={styles.resumenText}>
            IVA (19 %): ${(producto.precio * 0.19).toLocaleString('es-CO')}
          </Text>
          <Text style={styles.resumenText}>
            Envío: $
            {opcionesEnvio
              .find((o) => o.id === opcionSeleccionada)
              ?.costo.toLocaleString('es-CO')}
          </Text>
          <Text style={styles.totalText}>
            Total: ${total.toLocaleString('es-CO')}
          </Text>
        </View>
      )}

      <TouchableOpacity style={styles.button} onPress={confirmarEnvio}>
        <Text style={styles.buttonText}>Confirmar envío</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.secondaryButtonText}>Volver al detalle</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 20 },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    color: '#1E293B',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardSeleccionada: {
    borderColor: '#e70000ff',
    backgroundColor: '#EFF6FF',
  },
  optionTitle: { fontSize: 18, fontWeight: '600', color: '#1E293B' },
  optionText: { fontSize: 14, color: '#475569', marginVertical: 4 },
  optionCost: { fontSize: 15, fontWeight: '500', color: '#e70000ff' },
  resumen: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    borderColor: '#E2E8F0',
    borderWidth: 1,
    marginVertical: 20,
  },
  resumenText: { fontSize: 15, color: '#334155', marginBottom: 4 },
  totalText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#b12727ff',
    marginTop: 6,
  },
  button: {
    backgroundColor: '#e70000ff',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  secondaryButton: {
    backgroundColor: '#E2E8F0',
  },
  secondaryButtonText: {
    color: '#1E293B',
    fontWeight: '600',
    fontSize: 16,
  },
});
