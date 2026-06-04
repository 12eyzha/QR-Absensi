import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import QRCode from "react-native-qrcode-svg";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const generateAbsensi = async () => {
    setLoading(true);
    setShowQR(false);

    // Simulasi proses asynchronous
    await new Promise((resolve) => setTimeout(resolve, 3000));

    setLoading(false);
    setShowQR(true);
  };

  const dataMahasiswa = `
Nama: Rayhan Bagas
NIM: 071
Mata Kuliah: Mobile Programming
Status: Hadir
`;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>QR Absensi Mahasiswa</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={generateAbsensi}
      >
        <Text style={styles.buttonText}>
          Generate QR Absensi
        </Text>
      </TouchableOpacity>

      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>
            Membuat QR Absensi...
          </Text>
        </View>
      )}

      {showQR && (
        <View style={styles.qrContainer}>
          <QRCode
            value={dataMahasiswa}
            size={220}
          />

          <Text style={styles.name}>
            Rayhan Bagas
          </Text>

          <Text style={styles.nim}>
            NIM: 071
          </Text>

          <Text style={styles.success}>
            QR Absensi Berhasil Dibuat
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
  },

  button: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  loadingContainer: {
    marginTop: 25,
    alignItems: "center",
  },

  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },

  qrContainer: {
    marginTop: 30,
    alignItems: "center",
  },

  name: {
    marginTop: 15,
    fontSize: 18,
    fontWeight: "bold",
  },

  nim: {
    marginTop: 5,
    fontSize: 16,
  },

  success: {
    marginTop: 10,
    color: "green",
    fontWeight: "600",
  },
});