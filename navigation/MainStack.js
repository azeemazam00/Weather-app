import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CitySearchScreen from "../screens/CitySearchScreen";
import ForecastScreen from "../screens/ForecastScreen";
import SettingsScreen from "../screens/SettingsScreen";
import WeatherScreen from "../screens/WeatherScreen";

const Stack = createNativeStackNavigator();

export default function MainStack() {
  return (
    <Stack.Navigator
      initialRouteName="Weather"
      screenOptions={{
        headerStyle: {
          backgroundColor: "#1E3A8A",
        },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: {
          fontSize: 20,
          fontWeight: "700",
        },
        headerShadowVisible: false,
        headerBackTitleVisible: false,
        animation: "slide_from_right",
        contentStyle: {
          backgroundColor: "#F5F7FA",
        },
      }}
    >
      <Stack.Screen
        name="Weather"
        component={WeatherScreen}
        options={{
          title: "🌤 Weather Dashboard",
          headerLargeTitle: true,
        }}
      />

      <Stack.Screen
        name="CitySearch"
        component={CitySearchScreen}
        options={{
          title: "🔍 Search City",
        }}
      />

      <Stack.Screen
        name="Forecast"
        component={ForecastScreen}
        options={{
          title: "📊 Forecast Details",
        }}
      />

      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: "⚙ Settings",
        }}
      />
    </Stack.Navigator>
  );
}
