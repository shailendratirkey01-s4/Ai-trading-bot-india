import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ActivityIndicator } from 'react-native';
import LiveFIFAScoreboard from './screens/LiveFIFAScoreboard';

export default function App() {
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
    // Simulate app initialization
    setTimeout(() => {
      setAppReady(true);
    }, 500);
  }, []);

  if (!appReady) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#00D4FF" />
          <Text style={styles.loadingText}>Loading FIFA Scoreboard...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <LiveFIFAScoreboard />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e'
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#00D4FF',
    fontWeight: 'bold'
  }
});