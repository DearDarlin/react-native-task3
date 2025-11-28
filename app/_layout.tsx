import { Tabs } from "expo-router";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Foundation from '@expo/vector-icons/Foundation';


export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="home" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="(notes)/index"
        options={{
          title: "Notes",
          tabBarIcon: ({ color, size }) => (
            <Foundation name="clipboard-notes" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}

