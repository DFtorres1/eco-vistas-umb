import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import featuredProducts from './mocks/featuredProducts';
import { useUserMode } from './contexts/UserModeContext';

export default function TiendaScreen({ navigation }) {
  const [productos, setProductos] = useState([]);
  const { isBuyer } = useUserMode();

  const productosDestacados = featuredProducts;

  useEffect(() => {
    const cargarProductos = async () => {
      const guardados = await AsyncStorage.getItem('productos');
      if (guardados) setProductos(JSON.parse(guardados));
    };
    const unsubscribe = navigation.addListener('focus', cargarProductos);
    return unsubscribe;
  }, [navigation]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detalle', { producto: item })}
    >
      <Image source={{ uri: item.img }} style={styles.image} resizeMode="cover" />
      <View style={styles.info}>
        <Text style={styles.name}>{item.nombre}</Text>
        <Text style={styles.price}>${item.precio.toLocaleString('es-CO')}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={productos}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 120 }}
        ListHeaderComponent={
          <>
            <Text style={styles.title}>Tienda Virtual</Text>

            {/* Sección de productos destacados */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Productos Destacados</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {productosDestacados.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    onPress={() => navigation.navigate('Detalle', { producto: item })}
                    style={styles.destacadoCard}
                  >
                    <Image
                      source={{ uri: item.img }}
                      style={styles.destacadoImage}
                      resizeMode="contain"
                    />
                    <Text numberOfLines={1} style={styles.destacadoName}>
                      {item.nombre}
                    </Text>
                    <Text style={styles.destacadoPrice}>
                      ${item.precio.toLocaleString('es-CO')}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <Text style={styles.sectionTitle}>Mis Productos</Text>
            {productos.length === 0 && (
              <Text style={styles.emptyText}>No has agregado productos todavía.</Text>
            )}
          </>
        }

        ListFooterComponent={
          <TouchableOpacity
            style={styles.pedidosButton}
            onPress={() => navigation.navigate('Pedidos')}
          >
            <Text style={styles.pedidosButtonText}>Ver mis pedidos</Text>
          </TouchableOpacity>
        }
      />

      {!isBuyer && (
        <TouchableOpacity
          style={styles.floatingButton}
          onPress={() => navigation.navigate('AgregarProducto')}
        >
          <Text style={styles.plus}>＋</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f4f5', padding: 20 },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#e70000ff',
    marginBottom: 15,
    textAlign: 'center',
  },
  section: { marginBottom: 25 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#e70000ff',
    marginBottom: 10,
  },
  destacadoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginRight: 15,
    padding: 12,
    width: 180,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  destacadoImage: {
    width: '100%',
    height: 140,
    borderRadius: 8,
    marginBottom: 10,
  },
  destacadoName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  destacadoPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#e70000ff',
    marginTop: 4,
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    marginTop: 15,
    fontSize: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  image: { width: '100%', height: 180 },
  info: { padding: 12 },
  name: { fontSize: 16, fontWeight: '600', color: '#111' },
  price: { color: '#e70000ff', marginTop: 5, fontWeight: 'bold', fontSize: 16 },

  // 🔵 Botón "Ver mis pedidos" (abajo)
  pedidosButton: {
    backgroundColor: '#f43838ff',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 20,
    alignSelf: 'center',
    paddingHorizontal: 30,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  pedidosButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
    textAlign: 'center',
  },

  floatingButton: {
    position: 'absolute',
    bottom: 30,
    right: 25,
    backgroundColor: '#e70000ff',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 6,
  },
  plus: { color: '#fff', fontSize: 32, marginTop: -3 },
});
