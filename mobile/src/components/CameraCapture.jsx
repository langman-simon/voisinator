import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function CameraCapture({ visible, onCapture, onClose }) {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('back');
  const [isTaking, setIsTaking] = useState(false);

  async function takePicture() {
    if (!cameraRef.current || isTaking) return;
    setIsTaking(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.4 });
      onCapture(photo.uri);
    } finally {
      setIsTaking(false);
    }
  }

  function toggleFacing() {
    setFacing((current) => (current === 'back' ? 'front' : 'back'));
  }

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.container}>
        {!permission ? (
          <ActivityIndicator style={styles.center} color="#fff" />
        ) : !permission.granted ? (
          <View style={styles.center}>
            <Text style={styles.message}>
              L'accès à l'appareil photo est nécessaire pour prendre une photo.
            </Text>
            <Pressable style={styles.permissionButton} onPress={requestPermission}>
              <Text style={styles.permissionText}>Autoriser la caméra</Text>
            </Pressable>
            <Pressable onPress={onClose} hitSlop={8}>
              <Text style={styles.cancelText}>Annuler</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <CameraView ref={cameraRef} style={styles.camera} facing={facing} />

            <View style={styles.controls}>
              <Pressable onPress={onClose} hitSlop={12}>
                <Ionicons name="close" size={32} color="#fff" />
              </Pressable>

              <Pressable
                style={[styles.shutter, isTaking && styles.shutterDisabled]}
                onPress={takePicture}
                disabled={isTaking}
              >
                <View style={styles.shutterInner} />
              </Pressable>

              <Pressable onPress={toggleFacing} hitSlop={12}>
                <Ionicons name="camera-reverse-outline" size={32} color="#fff" />
              </Pressable>
            </View>
          </>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  camera: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 16 },
  message: { color: '#fff', fontSize: 16, textAlign: 'center' },
  permissionButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  permissionText: { color: '#fff', fontWeight: '600' },
  cancelText: { color: '#fff', fontSize: 14 },
  controls: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  shutter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterDisabled: { opacity: 0.5 },
  shutterInner: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#fff' },
});