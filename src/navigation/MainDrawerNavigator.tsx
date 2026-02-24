import { createDrawerNavigator } from "@react-navigation/drawer";

import { HomeScreen } from "../screens/main/HomeScreen";
import { MenuScreen } from "../screens/main/MenuScreen";
import { ChatScreen } from "../screens/main/ChatScreen";
import { WalletScreen } from "../screens/main/WalletScreen";
import { OrdersScreen } from "../screens/main/OrdersScreen";
import { ContactsScreen } from "../screens/main/ContactsScreen";
import { SettingsScreen } from "../screens/main/SettingsScreen";
import { ProfileScreen } from "../screens/main/ProfileScreen";
import { SecurityScreen } from "../screens/main/SecurityScreen";
import { HelpFAQScreen } from "../screens/main/HelpFAQScreen";
import { PersonalizationScreen } from "../screens/main/PersonalizationScreen";
import { MainDrawerParamList } from "./types";

const Drawer = createDrawerNavigator<MainDrawerParamList>();

export function MainDrawerNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerTitleAlign: "center",
      }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Drawer.Screen
        name="Menu"
        component={MenuScreen}
        options={{ headerShown: false }}
      />
      <Drawer.Screen
        name="Chat"
        component={ChatScreen}
        options={{ headerShown: false }}
      />
      <Drawer.Screen
        name="Wallet"
        component={WalletScreen}
        options={{ headerShown: false }}
      />
      <Drawer.Screen
        name="Orders"
        component={OrdersScreen}
        options={{ headerShown: false }}
      />
      <Drawer.Screen
        name="Contacts"
        component={ContactsScreen}
        options={{ headerShown: false }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ headerShown: false }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ headerShown: false }}
      />
      <Drawer.Screen
        name="Security"
        component={SecurityScreen}
        options={{ headerShown: false }}
      />
      <Drawer.Screen
        name="HelpFAQ"
        component={HelpFAQScreen}
        options={{ headerShown: false }}
      />
      <Drawer.Screen
        name="Personalization"
        component={PersonalizationScreen}
        options={{ headerShown: false }}
      />
    </Drawer.Navigator>
  );
}
