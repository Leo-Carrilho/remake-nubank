import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "./pages/Home";
import Account from "./pages/Account";
import Transferencias from "./pages/Transferencias";
import Welcome from "./pages/Welcome";
import SignIn from "./pages/SignIn";
import CustomBar from "./components/CustomTabBar"; 
import Cartoes from "./pages/Cartoes";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Componente para as telas com tab navigation (TABS)
function TabRoutes() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarShowLabel: false,
      }}
      tabBar={(props) => <CustomBar {...props} />}
    >
      <Tab.Screen name="HomeTab" component={Home} options={{ tabBarIcon: "compare-arrows" }} />
      <Tab.Screen name="Transferências" component={Transferencias} options={{ tabBarIcon: "attach-money" }} />
      <Tab.Screen name="AccountTab" component={Account} options={{ tabBarIcon: "account-circle" }} />
      
    </Tab.Navigator>
  );

}

// Componente principal de rotas
export default function Routes() {
  return (
   <Stack.Navigator
  screenOptions={{ headerShown: false }}
  initialRouteName="Welcome"
>
  <Stack.Screen name="Welcome" component={Welcome} />
  <Stack.Screen name="SignIn" component={SignIn} />
  <Stack.Screen name="Main" component={TabRoutes} />

  {/* aqui adiciona a tela de cartões */}
  <Stack.Screen name="Cartoes" component={Cartoes} />
</Stack.Navigator>

  );
}