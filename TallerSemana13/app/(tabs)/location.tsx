import * as Location from "expo-location";
import { useState } from "react";
import { Button, Text, View } from "react-native";

export default function LocationScreen() {
  const [location, setLocation] = useState<any>(null);
  const [permission, setPermission] = useState(false);

  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      setPermission(false);
      return;
    }

    setPermission(true);

    let loc = await Location.getCurrentPositionAsync({});
    setLocation(loc);
  };

  return (
    <View style={{ marginTop: 50 }}>
      <Button title="Obtener ubicación" onPress={getLocation} />

      {!permission && <Text>Permiso no concedido</Text>}

      {location && (
        <>
          <Text>Latitud: {location.coords.latitude}</Text>
          <Text>Longitud: {location.coords.longitude}</Text>
        </>
      )}
    </View>
  );
}