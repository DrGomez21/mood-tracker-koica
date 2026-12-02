
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';

import { useTheme } from '@react-navigation/native';

const EmotionBadge = ({ label, image }) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.surface },
      ]}
    >
      <Image
        source={image}
        style={styles.image}
      />

      <Text
        style={[
          styles.label,
          { color: colors.text },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 99,
    gap: 4,
  },

  image: {
    width: 24,
    height: 16,
    resizeMode: 'contain',
  },

  label: {
    fontSize: 12,
    fontWeight: '500',
  },
});

export default EmotionBadge;
