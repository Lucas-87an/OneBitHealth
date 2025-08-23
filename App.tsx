import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Home from './Home';
import Main from './src/components/Main';
import Explication from './src/components/Explication';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Drawer.Screen name="Home" component={Home} options={{title: "Início"}} />
        <Drawer.Screen name="Main" component={Main} options={{title: "Formulário"}} />
        <Drawer.Screen name="Explication" component={Explication} options={{title: "O que é IMC?"}} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

