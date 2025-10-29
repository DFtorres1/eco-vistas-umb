import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { UserModeProvider } from './screens/contexts/UserModeContext';
import MainScreen from './screens/MainScreen';
import TiendaScreen from './screens/TiendaScreen';
import MaestroScreen from './screens/MaestroScreen';
import DetalleScreen from './screens/DetalleScreen';
import AgregarProductoScreen from './screens/AgregarProductoScreen';
import EnviosScreen from './screens/EnviosScreen';
import EditarProductoScreen from './screens/EditarProductoScreen';
import SeguimientoScreen from './screens/SeguimientoScreen';
import PedidosScreen from './screens/PedidosScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <UserModeProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Main">
          <Stack.Screen
            name="Main"
            component={MainScreen}
            options={{ title: 'Inicio', headerShown: false }}
          />
          <Stack.Screen
            name="Tienda"
            component={TiendaScreen}
            options={{ title: 'Tienda Virtual' }}
          />
          <Stack.Screen
            name="TiendaComprador"
            component={TiendaScreen}
            options={{ title: 'Tienda Virtual' }}
          />
          <Stack.Screen
            name="Maestro"
            component={MaestroScreen}
            options={{ title: 'Mis Productos' }}
          />
          <Stack.Screen
            name="Detalle"
            component={DetalleScreen}
            options={{ title: 'Detalle del Producto' }}
          />
          <Stack.Screen
            name="AgregarProducto"
            component={AgregarProductoScreen}
            options={{ title: 'Agregar Producto' }}
          />
          <Stack.Screen
            name="Envios"
            component={EnviosScreen}
            options={{ title: 'Opciones de Envío' }}
          />
          <Stack.Screen
            name="EditarProducto"
            component={EditarProductoScreen}
            options={{ title: 'Editar Producto' }}
          />
          <Stack.Screen
            name="Seguimiento"
            component={SeguimientoScreen}
            options={{ title: 'Seguimiento del Pedido' }}
          />
          <Stack.Screen
            name="Pedidos"
            component={PedidosScreen}
            options={{ title: 'Mis Pedidos' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </UserModeProvider>
  );
}
