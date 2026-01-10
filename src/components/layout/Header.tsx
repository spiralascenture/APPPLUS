import { TouchableOpacity, View,StyleSheet,  Text, } from "react-native";
import { router } from "expo-router";
import { FontAwesome} from "@expo/vector-icons";
import MenusIconButton from "@/components/menus-icon-button";
import { useAuthStore } from "@/stores/useAuthStore";
import { useNavigationHelpers } from "@/hooks/useNavigationHelpers";
import { layoutStyles } from "@/components/layout/styles";
import React from "react";

export default function Header() {
  const { logout } = useAuthStore();
  const { getIconColor, navigateWithKeyboardDismiss } = useNavigationHelpers();

  return (
    <View style={layoutStyles.layoutBar}>
      <MenusIconButton
        icon={
          <FontAwesome name="user-circle-o" size={32} color={getIconColor("/profile")} />
        }
        onPress={() => navigateWithKeyboardDismiss("/profile")}
      />
      <TouchableOpacity onPress={() => router.navigate("/login")} >
          <Text style={styles.seeMore}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  containerView: {
    flex: 1,
    padding: 20,
  },
  mural: {
    width: "100%",
    height: 160,
    backgroundColor: "#8D6E63",
    borderRadius: 12,
    marginTop: 20,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
  seeMore: {
    fontSize: 13,
    color: "#5c00ba",
    fontWeight: "bold",
  },
  historyItem: {
    width: 100,
    height: 100,
    backgroundColor: "#ccc",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  historyText: {
    marginTop: 6,
    fontWeight: "bold",
    fontSize: 13,
  },
  historySub: {
    fontSize: 11,
    color: "#555",
  },
  highlightItem: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
});