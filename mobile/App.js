import React, { useCallback, useEffect, useRef, useState } from "react";
import { BackHandler, Linking, Platform, SafeAreaView, StatusBar, StyleSheet, View, ActivityIndicator, Text } from "react-native";
import { WebView } from "react-native-webview";

const HOME = "https://khwaldtw46-sudo.github.io/video-plus/";

export default function App() {
  const web = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [loading, setLoading] = useState(true);

  const handleBack = useCallback(() => {
    if (canGoBack && web.current) {
      web.current.goBack();
      return true;
    }
    return false;
  }, [canGoBack]);

  useEffect(() => {
    if (Platform.OS !== "android") return;
    const sub = BackHandler.addEventListener("hardwareBackPress", handleBack);
    return () => sub.remove();
  }, [handleBack]);

  const handleMessage = (event) => {
    try {
      const data = JSON.parse(event.nativeEvent.data || "{}");
      if (data.type === "DOWNLOAD_DIRECT" && typeof data.url === "string") {
        const parsed = new URL(data.url);
        const allowed = parsed.protocol === "https:" && /\\.(mp4|webm|mov|m4v|mp3|m4a|aac|ogg)$/i.test(parsed.pathname);
        if (allowed) Linking.openURL(data.url).catch(() => {});
      }
    } catch (_) {}
  };

  const handleNavigation = (request) => {
    const url = request.url || "";
    if (url.startsWith(HOME) || url.startsWith("https://www.youtube.com/") ||
        url.startsWith("https://youtube.com/") || url.startsWith("https://www.youtube-nocookie.com/")) {
      return true;
    }
    if (url.startsWith("https://") || url.startsWith("mailto:")) {
      Linking.openURL(url).catch(() => {});
    }
    return false;
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0b0b0d" />
      <View style={styles.container}>
        {loading && <View style={styles.loading}><ActivityIndicator size="large" color="#e52343" /><Text style={styles.loadingText}>جاري فتح Video Plus…</Text></View>}
        <WebView
          ref={web}
          source={{ uri: HOME }}
          onNavigationStateChange={(s) => setCanGoBack(s.canGoBack)}\n          onMessage={handleMessage}\n          injectedJavaScriptBeforeContentLoaded={"window.VP_NATIVE_DOWNLOAD = true; true;"}
          onShouldStartLoadWithRequest={handleNavigation}
          onLoadEnd={() => setLoading(false)}
          onError={() => setLoading(false)}
          javaScriptEnabled
          domStorageEnabled
          allowsInlineMediaPlayback
          mediaPlaybackRequiresUserAction={false}
          setSupportMultipleWindows={false}
          originWhitelist={["https://*"]}
          style={styles.web}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0b0b0d" },
  container: { flex: 1, backgroundColor: "#0b0b0d" },
  web: { flex: 1, backgroundColor: "#0b0b0d" },
  loading: { ...StyleSheet.absoluteFillObject, zIndex: 2, alignItems: "center", justifyContent: "center", backgroundColor: "#0b0b0d" },
  loadingText: { color: "#f7f7fa", marginTop: 12, fontSize: 14 }
});
