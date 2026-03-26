import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/tokens';

type SurfaceCardProps = {
  title: string;
  subtitle?: string;
  tone?: 'default' | 'warm' | 'mint' | 'sky' | 'lavender';
  children?: ReactNode;
};

const toneStyles = {
  default: colors.surface,
  warm: colors.surfaceStrong,
  mint: colors.mint,
  sky: '#EAF7FF',
  lavender: '#F2EEFF',
} as const;

export function SurfaceCard({ title, subtitle, tone = 'default', children }: SurfaceCardProps) {
  return (
    <View style={[styles.card, { backgroundColor: toneStyles[tone] }]}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.line,
    gap: 10,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
});
