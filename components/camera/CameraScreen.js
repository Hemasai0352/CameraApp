import { CameraView, Camera } from "expo-camera";
import { useState, useRef, useEffect } from "react";
import {
    Button,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    SafeAreaView,
    Image,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import * as MediaLibrary from "expo-media-library";
import * as Location from 'expo-location';



export default function CameraFunction() {
    const [cameraPermission, setCameraPermission] = useState(); //State variable for camera permission
    const [mediaLibraryPermission, setMediaLibraryPermission] = useState(); //State variable for media library permission
    const [micPermission, setMicPermission] = useState();
    //// state variable for microphone permission
    const [locationPermission, setLocationPermission] = useState();
    const [location, setLocation] = useState(null);
    const [cameraMode, setCameraMode] = useState("video"); //State variable for picture or video. By default it will be for picture
    const [facing, setFacing] = useState("back");
    const [video, setVideo] = useState(); //After video is recorded this state will be updated
    const [recording, setRecording] = useState(false); //State will be true when the camera will be recording

    let cameraRef = useRef(); //Creates a ref object and assigns it to the variable cameraRef.
    const navigation = useNavigation();

    //When the screen is rendered initially the use effect hook will run and check if permission is granted to the app to access the Camera, Microphone and Media Library.
    useEffect(() => {
        (async () => {
            const cameraPermission = await Camera.requestCameraPermissionsAsync();
            const mediaLibraryPermission =
                await MediaLibrary.requestPermissionsAsync();
            const microphonePermission =
                await Camera.requestMicrophonePermissionsAsync();
            const locationPerm = await Location.requestForegroundPermissionsAsync();
            setCameraPermission(cameraPermission.status === "granted");
            setMediaLibraryPermission(mediaLibraryPermission.status === "granted");
            setMicPermission(microphonePermission.status === "granted");
            if (locationPerm.status === "granted") {

                const loc = await Location.getCurrentPositionAsync({});
                setLocation(loc); // actual coordinates
                setLocationPermission(locationPerm.status === "granted")
            }
        })();
    }, []);

    //If permissions are not granted app will have to wait for permissions
    if (
        cameraPermission === undefined ||
        mediaLibraryPermission === undefined ||
        micPermission === undefined || locationPermission === undefined
    ) {
        return <Text>Request Permissions....</Text>;
    } else if (!cameraPermission) {
        return (
            <Text>
                Permission for camera not granted. Please change this in settings
            </Text>
        );
    }

    //Function to toggle between back and front camera
    function toggleCameraFacing() {
        setFacing((current) => (current === "back" ? "front" : "back"));
    }




    async function recordVideo() {
        if (!cameraRef.current) return;
        setRecording(true);

        try {
            const newVideo = await cameraRef.current.recordAsync(); // no maxDuration
            setVideo(newVideo);
            console.log("Recorded video URI:", newVideo.uri);
            navigation.navigate("VideoScreen", { uri: newVideo.uri });
        } catch (e) {
            console.log("Recording error:", e);
            setRecording(false);
        }
    }
    function stopRecording() {
        setRecording(false);
        cameraRef.current.stopRecording();
        console.log("Recording stopped");
    }


    return (
        <View style={styles.container}>
            <CameraView
                style={styles.camera}
                facing={facing}
                ref={cameraRef}
                mode={cameraMode}
            >
            
                <View style={styles.buttonContainer}>
                        <View style={{ position: 'absolute', bottom: 60, left: 20 }}>
                    <Text style={{ color: 'white' }}>{new Date().toLocaleString()}</Text>
                    {location && (
                        <Text style={{ color: 'white' }}>
                            Lat: {location.coords.latitude.toFixed(4)}, Lon: {location.coords.longitude.toFixed(4)}
                        </Text>
                    )}
                </View>
                    <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
                        <Ionicons name="camera-reverse-outline" size={20} color="white" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.button} onPress={recordVideo}>
                        <Ionicons name="videocam-outline" size={20} color="white" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} onPress={stopRecording}>
                        <Ionicons name="stop-circle-outline" size={20} color="white" />
                    </TouchableOpacity>
                </View>

            </CameraView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
    },
    message: {
        textAlign: "center",
        paddingBottom: 10,
    },
    camera: {
        flex: 1,
    },
    buttonContainer: {
        flex: 1,
        flexDirection: "row",
        backgroundColor: "transparent",
        margin: 20,
    },
    shutterContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        margin: 20,
    },
    button: {
        flex: 1,
        alignSelf: "flex-end",
        alignItems: "center",
    },
    btnContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-evenly",
        backgroundColor: "white",
    },
    btn: {
        justifyContent: "center",
        margin: 10,
        elevation: 5,
    },
    imageContainer: {
        height: "95%",
        width: "100%",
    },
    preview: {
        alignSelf: "stretch",
        flex: 1,
        width: "auto",
    },
    text: {
        fontSize: 24,
        fontWeight: "bold",
        color: "white",
    },
});