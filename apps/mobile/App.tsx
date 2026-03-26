import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { demoProject } from './src/data/demo-project';
import { EditScreen } from './src/screens/EditScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { Preview3DScreen } from './src/screens/Preview3DScreen';
import { ScanScreen } from './src/screens/ScanScreen';
import { colors } from './src/theme/tokens';

type AppScreen = 'home' | 'scan' | 'edit' | 'preview';

const tabs: { id: AppScreen; label: string }[] = [
  { id: 'home', label: '홈' },
  { id: 'scan', label: '스캔' },
  { id: 'edit', label: '2D 수정' },
  { id: 'preview', label: '3D' },
];

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');

  const content = (() => {
    switch (screen) {
      case 'scan':
        return <ScanScreen project={demoProject} />;
      case 'edit':
        return <EditScreen project={demoProject} />;
      case 'preview':
        return <Preview3DScreen project={demoProject} />;
      case 'home':
      default:
        return <HomeScreen project={demoProject} onNavigate={setScreen} />;
    }
  })();

  return (
    <SafeAreaView style={styles.app}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.brand}>RemadeHome</Text>
        <Text style={styles.subhead}>방 하나부터 시작하는 배치 추천 앱</Text>
      </View>
      <View style={styles.tabRow}>
        {tabs.map((tab) => {
          const active = tab.id === screen;

          return (
            <Pressable
              key={tab.id}
              onPress={() => setScreen(tab.id)}
              style={[styles.tab, active && styles.tabActive]}
            >
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>
      {content}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 10,
    gap: 2,
    backgroundColor: colors.backgroundElevated,
  },
  brand: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
  },
  subhead: {
    color: colors.muted,
    fontSize: 13,
  },
  tabRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: colors.backgroundElevated,
  },
  tab: {
    borderRadius: 999,
    paddingVertical: 9,
    paddingHorizontal: 13,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
  },
  tabActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  tabLabel: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 13,
  },
  tabLabelActive: {
    color: '#FFFFFF',
  },
});
