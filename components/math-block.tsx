import { useState, useCallback } from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import { WebView, WebViewMessageEvent } from 'react-native-webview';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { createMathHtml } from '@/utils/katex-html';

interface Props {
  content: string;
}

export function MathBlock({ content }: Props) {
  const theme = useColorScheme() ?? 'light';
  const [height, setHeight] = useState(300);
  const [ready, setReady] = useState(false);

  const html = createMathHtml(content, theme);

  const onMessage = useCallback((event: WebViewMessageEvent) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === 'resize' && typeof data.height === 'number') {
        setHeight(data.height);
        setReady(true);
      }
    } catch {
      // ignore invalid messages
    }
  }, []);

  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <iframe
          srcDoc={html}
          style={{
            border: 'none',
            width: '100%',
            height: ready ? height : 300,
            backgroundColor: 'transparent',
          } as any}
          onLoad={(e: any) => {
            try {
              const doc = e.target.contentDocument;
              if (doc) {
                const h = doc.body.scrollHeight;
                setHeight(h);
                setReady(true);
              }
            } catch {
              // cross-origin guard
            }
          }}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { height: ready ? height : 300, opacity: ready ? 1 : 0.3 }]}>
      <WebView
        source={{ html }}
        style={styles.webview}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        onMessage={onMessage}
        originWhitelist={['*']}
        javaScriptEnabled
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    overflow: 'hidden',
    minHeight: 100,
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});
