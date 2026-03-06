import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ROUTES } from '../utils';

import LandingScreen from '../screens/LandingScreen';
import Login from '../screens/auth/login';
import Register from '../screens/auth/register';

const Stack = createNativeStackNavigator();

const AuthNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.LANDING}
      screenOptions={{
        headerStyle: { backgroundColor: '#2ea8a2' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen
        name={ROUTES.LANDING}
        component={LandingScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name={ROUTES.LOGIN} component={Login} />
      <Stack.Screen name={ROUTES.REGISTER} component={Register} />
    </Stack.Navigator>
  );
};

export default AuthNavigation;
