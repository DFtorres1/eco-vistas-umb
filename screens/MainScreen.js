import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import { useUserMode } from './contexts/UserModeContext';

export default function MainScreen({ navigation }) {
  const { setIsBuyer } = useUserMode();
  
  return (
    <ImageBackground
      // source={require('../assets/welcome.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>La canasta</Text>
        <Text style={styles.subtitle}>Supermercado familiar</Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              setIsBuyer(false); 
              navigation.navigate('Tienda')
            }}
          >
            <Text style={styles.buttonText}>Vendedor</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              setIsBuyer(true); 
              navigation.navigate('TiendaComprador')
            }}
          >
            <Text style={styles.buttonText}>Comprador</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center'
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(255, 239, 239, 1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: '#e70000ff',
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  subtitle: {
    color: '#e70000ff',
    fontSize: 18,
    marginBottom: 30,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  buttonContainer: {
    width: '70%',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 140
  },
  button: {
    backgroundColor: '#ff0000ff',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
    width: '100%',
    height: 60,
    justifyContent: 'center',
    alignItems: 'center'
  },
  buttonText: { color: '#ffffffff', fontSize: 18, fontWeight: 'bold' },
});
