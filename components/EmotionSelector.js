
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';

import EmotionChip from './EmotionChip';
import { MOODS } from '../constants/Moods';

export default function EmotionSelector({
  selected = [],
  onChange,
  emotions = MOODS,
}) {
  const { colors } = useTheme();

  const toggleEmotion = (id) => {
    if (selected.includes(id)) {
      onChange(
        selected.filter(emotionId => emotionId !== id)
      );
    } else {
      onChange([...selected, id]);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>
        ¿Qué emociones sientes?
      </Text>

      <View style={styles.grid}>
        {emotions.map(emotion => (
          <View key={emotion.id} style={styles.item}>
            <EmotionChip
              label={emotion.label}
              image={emotion.asset}
              selected={selected.includes(emotion.id)}
              onPress={() => toggleEmotion(emotion.id)}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 23,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 32,
    rowGap: 8,
  },

  item: {
    flexBasis: 0,
    flexGrow: 1,
    minWidth: '40%',
    maxWidth: '50%',
  },
});
