// screens/PedidosScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function PedidosScreen({ navigation }) {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    const cargarPedidos = async () => {
      const data = await AsyncStorage.getItem('pedidos');
      if (data) setPedidos(JSON.parse(data));
    };
    const unsubscribe = navigation.addListener('focus', cargarPedidos);
    return unsubscribe;
  }, [navigation]);

  const actualizarEstado = async (id) => {
    const nuevosPedidos = pedidos.map((p) => {
      if (p.id === id) {
        const siguiente =
          p.estado === 'En preparación'
            ? 'Enviado'
            : p.estado === 'Enviado'
            ? 'Entregado'
            : 'Entregado';
        return { ...p, estado: siguiente };
      }
      return p;
    });
    setPedidos(nuevosPedidos);
    await AsyncStorage.setItem('pedidos', JSON.stringify(nuevosPedidos));
  };

  const eliminarPedido = async (id) => {
    Alert.alert(
      'Eliminar pedido',
      '¿Seguro que deseas eliminar este pedido?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            const filtrados = pedidos.filter((p) => p.id !== id);
            setPedidos(filtrados);
            await AsyncStorage.setItem('pedidos', JSON.stringify(filtrados));
          },
        },
      ]
    );
  };

  const renderPedido = ({ item }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.nombre}>{item.producto}</Text>
        <Text style={styles.text}>Envío: {item.envio}</Text>
        <Text style={styles.text}>Total: ${item.total.toLocaleString('es-CO')}</Text>
        <Text style={styles.estado}>Estado: {item.estado}</Text>
        <Text style={styles.fecha}>{item.fecha}</Text>
      </View>

      <View style={styles.botonesContainer}>
        {item.estado !== 'Entregado' && (
          <TouchableOpacity
            style={styles.botonActualizar}
            onPress={() => actualizarEstado(item.id)}
          >
            <Text style={styles.botonTexto}>Actualizar</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.botonEliminar}
          onPress={() => eliminarPedido(item.id)}
        >
          <Text style={styles.botonTexto}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Pedidos</Text>

      {pedidos.length === 0 ? (
        <Text style={styles.empty}>Aún no tienes pedidos realizados.</Text>
      ) : (
        <FlatList
          data={pedidos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderPedido}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 20 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 20, color: '#1E293B' },
  empty: { fontSize: 16, color: '#64748B', textAlign: 'center', marginTop: 40 },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nombre: { fontSize: 17, fontWeight: '600', color: '#1E293B' },
  text: { color: '#694747ff', fontSize: 14, marginTop: 2 },
  estado: { marginTop: 6, fontWeight: '600', color: '#e70000ff' },
  fecha: { fontSize: 12, color: '#94A3B8', marginTop: 4 },
  botonesContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 8,
  },
  botonActualizar: {
    backgroundColor: '#eb2525ff',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    minWidth: 90,
    alignItems: 'center',
  },
  botonEliminar: {
    backgroundColor: '#ff2424ff',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    minWidth: 90,
    alignItems: 'center',
  },
  botonTexto: { color: '#fff', fontWeight: '600', fontSize: 13 },
});
