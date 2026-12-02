
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

import { useTheme } from '@react-navigation/native';

export default function EmotionChip({
  label,
  image,
  selected = false,
  onPress,
}) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      style={[
        styles.container,
        {
          backgroundColor: selected
            ? colors.accentBackground
            : 'transparent',
        },
      ]}
    >
      <View style={styles.imageContainer}>
        <Image
          source={image}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <Text
        style={[
          styles.label,
          { color: colors.text },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    gap: 8,
  },

  imageContainer: {
    width: 80,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },

  image: {
    width: 72,
    height: 54,
  },

  label: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
});
