import { NavigationContainer } from "@react-navigation/native";
import { CityProvider } from "./context/CityContext";
import MainStack from "./navigation/MainStack";

export default function App() {
  return (
    <CityProvider>
      <NavigationContainer>
        <MainStack />
      </NavigationContainer>
    </CityProvider>
  );
}
