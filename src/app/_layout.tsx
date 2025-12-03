import { useEffect } from "react";
import { Stack, router } from "expo-router";
import { useAuthStore } from "@/stores/useAuthStore";

export default function RootLayout() {
  const { isLoggedIn } = useAuthStore();

  useEffect(() => {
    // Redireciona baseado no estado de autenticação
    if (isLoggedIn) {
      router.replace("/categories");
    } else {
      router.replace("/login");
    }
  }, [isLoggedIn]);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      {/* Telas de autenticação */}
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="index" />

      {/* Telas autenticadas */}
      <Stack.Screen name="dashboard" />
      <Stack.Screen name="categories" />
      <Stack.Screen name="listage" />
      <Stack.Screen name="offering-profile" />
      <Stack.Screen name="profile" />
      <Stack.Screen name="profile-form" />
      <Stack.Screen name="profileScreen" />
      <Stack.Screen name="vendor-panel" />
      <Stack.Screen name="create-offering-form" />
      
      {/* Outras telas */}
      <Stack.Screen name="menuPage" />
      <Stack.Screen name="telaConfiguracoes" />
      <Stack.Screen name="telaEvento" />
      <Stack.Screen name="telaListaSaude" />
      <Stack.Screen name="telaNegocio" />
      <Stack.Screen name="comunidadePeloMundo" />
      <Stack.Screen name="emphasis" />
      <Stack.Screen name="initial-map" />
      <Stack.Screen name="mapLocator" />
      <Stack.Screen name="companyProfile" />
      <Stack.Screen name="favoritesPage" />
    </Stack>
  );
}
