import React, { useRef, useEffect, useState } from "react";
import { StyleSheet, View, TouchableOpacity } from "react-native";
import { Video } from "expo-av";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as MediaLibrary from "expo-media-library";

export default function VideoScreen({ route }) {
  const { uri } = route.params;
  const navigation = useNavigation();
  const videoRef = useRef(null);
  const [status, setStatus] = useState({});

  useEffect(() => {
    (async () => {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== "granted") alert("Media library permission required!");
    })();
  }, []);

  const saveVideo = async () => {
    await MediaLibrary.saveToLibraryAsync(uri);
    navigation.navigate("CameraScreen");
  };

  return (
    <View style={styles.contentContainer}>
      <Video
        ref={videoRef}
        source={{ uri }}
        style={styles.video}
        useNativeControls
        resizeMode="contain"
        isLooping
        onPlaybackStatusUpdate={status => setStatus(() => status)}
      />
      <View style={styles.btnContainer}>
        <TouchableOpacity onPress={saveVideo} style={styles.btn}>
          <Ionicons name="save-outline" size={30} color="black" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("CameraScreen")} style={styles.btn}>
          <Ionicons name="trash-outline" size={30} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contentContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  video: { width: "100%", height: 300, backgroundColor: "black" },
  btnContainer: { flexDirection: "row", justifyContent: "space-evenly", width: "100%", marginTop: 20 },
  btn: { justifyContent: "center", alignItems: "center" },
});
