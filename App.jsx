import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Button, Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import Home from './screens/Home';
import Teste from './screens/Teste';
import AnotherTest from './screens/AnotherTest';
import { Linking } from 'react-native';
import { View } from 'react-native-web';

const BottomTabs = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <BottomTabs.Navigator
        initialRouteName="Home"
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = focused ? 'home-variant' : 'home-variant-outline';
            } else if (route.name === 'Teste') {
              iconName = focused ? 'poker-chip' : 'poker-chip';
            } else if (route.name === 'AnotherTest') {
              iconName = focused ? 'dice-multiple' : 'dice-multiple-outline';
            }

            return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
          },
          tabBarStyle: {
            backgroundColor: '#000',
            borderTopWidth: 2,
            borderTopColor: '#000',
            boxShadow: '0 0 15px black',
          },
          headerStyle: {
            backgroundColor: '#000',
            borderBottomWidth: 2,
            borderBottomColor: '#000',
            boxShadow: '0 0 15px black',
          },
          headerTintColor: '#ff5100',
          tabBarActiveTintColor: '#ff5100',
          tabBarInactiveTintColor: 'gray',
          headerRight: () => (
            <View style={styles.viewLogo}>
              <Button
                title='Betano'
                onPress={() => Linking.openURL('https://www.betano.bet.br/?gad_source=1&gad_campaignid=22577573917&gbraid=0AAAAA-b5N3psk3BZQJHTJCA__g4QnKUYP&gclid=EAIaIQobChMIjZ7Ssoq_jwMV8TlECB0WAg-xEAAYASAAEgL47_D_BwE')}
                color={'#ff5100'}
              />
            <Image
              style={styles.img}
              source={require('./assets/CassinoDeluxe.png')}
            ></Image>
            </View>
          ),
        })}
      >
        <BottomTabs.Screen name="Home" component={Home} />
        <BottomTabs.Screen name="Teste" component={Teste} />
        <BottomTabs.Screen name="AnotherTest" component={AnotherTest} />
      </BottomTabs.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewLogo: {
    justifyContent: 'space-between',
    alignItems: 'center',
    width: 200,
    height: 34,
    flexDirection: 'row',
  },
  img: {
    height: 60,
    width: 60,
  }
});
