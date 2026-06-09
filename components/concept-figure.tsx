import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';

import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ConceptFigure as FigureData, ConceptFigureImage } from '@/types/concept';
import { getFigureSource } from '@/constants/figure-registry';

interface Props {
  figure: FigureData;
}

export function ConceptFigure({ figure }: Props) {
  const theme = useColorScheme() ?? 'light';

  const renderContent = () => {
    switch (figure.type) {
      case 'flow':
        return <FlowDiagram steps={figure.steps.map((s) => s.label)} theme={theme} />;
      case 'table':
        return <TableDiagram headers={figure.headers} rows={figure.rows} theme={theme} />;
      case 'image':
        return <ImageFigure figure={figure} />;
    }
  };

  return (
    <View style={styles.container}>
      <ThemedText type="defaultSemiBold" style={styles.title}>
        {figure.title}
      </ThemedText>
      {renderContent()}
      <ThemedText style={styles.caption}>{figure.caption}</ThemedText>
    </View>
  );
}

function ImageFigure({ figure }: { figure: ConceptFigureImage }) {
  const source = getFigureSource(figure.imageKey);
  if (!source) return null;

  return (
    <View style={imageStyles.wrapper}>
      <Image
        source={source}
        style={[imageStyles.image, { aspectRatio: figure.aspectRatio }]}
        contentFit="contain"
        transition={200}
      />
    </View>
  );
}

function FlowDiagram({ steps, theme }: { steps: string[]; theme: string }) {
  const boxBg = theme === 'light' ? '#e8f4f8' : '#1a2c33';
  const borderColor = theme === 'light' ? '#0a7ea4' : '#4fc3f7';
  const arrowColor = theme === 'light' ? '#687076' : '#9BA1A6';

  return (
    <View style={flowStyles.container}>
      {steps.map((step, i) => (
        <View key={i}>
          <View
            style={[
              flowStyles.box,
              { backgroundColor: boxBg, borderColor },
            ]}
          >
            <ThemedText style={flowStyles.label}>{step}</ThemedText>
          </View>
          {i < steps.length - 1 && (
            <ThemedText style={[flowStyles.arrow, { color: arrowColor }]}>
              ↓
            </ThemedText>
          )}
        </View>
      ))}
    </View>
  );
}

function TableDiagram({
  headers,
  rows,
  theme,
}: {
  headers: string[];
  rows: string[][];
  theme: string;
}) {
  const headerBg = theme === 'light' ? '#e8f4f8' : '#1a2c33';
  const borderColor = theme === 'light' ? '#d0d7de' : '#3a3f44';
  const altRowBg = theme === 'light' ? '#f8f9fa' : '#1a1d1f';

  return (
    <View style={[tableStyles.table, { borderColor }]}>
      <View style={[tableStyles.row, { backgroundColor: headerBg, borderColor }]}>
        {headers.map((h, i) => (
          <View key={i} style={[tableStyles.cell, { borderColor }, i > 0 && tableStyles.cellBorder]}>
            <ThemedText type="defaultSemiBold" style={tableStyles.cellText}>
              {h}
            </ThemedText>
          </View>
        ))}
      </View>
      {rows.map((row, i) => (
        <View
          key={i}
          style={[
            tableStyles.row,
            { borderColor },
            i % 2 === 1 && { backgroundColor: altRowBg },
          ]}
        >
          {row.map((cell, j) => (
            <View key={j} style={[tableStyles.cell, { borderColor }, j > 0 && tableStyles.cellBorder]}>
              <ThemedText style={tableStyles.cellText}>{cell}</ThemedText>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    marginVertical: 4,
  },
  title: {
    fontSize: 14,
    textAlign: 'center',
  },
  caption: {
    fontSize: 12,
    opacity: 0.6,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

const flowStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  box: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1.5,
    minWidth: 200,
    alignItems: 'center',
  },
  label: {
    fontSize: 13,
    textAlign: 'center',
  },
  arrow: {
    fontSize: 20,
    textAlign: 'center',
    lineHeight: 28,
  },
});

const imageStyles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
  },
  image: {
    width: '100%',
    borderRadius: 4,
  },
});

const tableStyles = StyleSheet.create({
  table: {
    borderWidth: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
  },
  cell: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  cellBorder: {
    borderLeftWidth: 1,
  },
  cellText: {
    fontSize: 13,
  },
});
