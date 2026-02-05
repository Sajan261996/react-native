import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import StyleCard from '../components/StyleCard';
import { useStyleStore } from '../store/styleStore';

const STYLES = [
  {
    id: '1',
    name: 'Classic Fade',
    image: 'https://via.placeholder.com/120x140',
  },
  {
    id: '2',
    name: 'Short Beard',
    image: 'https://via.placeholder.com/120x140',
  },
  {
    id: '3',
    name: 'Party Makeup',
    image: 'https://via.placeholder.com/120x140',
  },
];

export default function StylePreview() {
  const { selectStyle, saveStyle } = useStyleStore();
  const [selfie, setSelfie] = useState(null);

  return (
    <View style={styles.container}>
      {/* DISCLAIMER */}
      <Text style={styles.disclaimer}>
        Preview for guidance only. Results may vary.
      </Text>

      {/* SELFIE PREVIEW */}
      <View style={styles.previewBox}>
        {selfie ? (
          <Image source={{ uri: selfie }} style={styles.selfie} />
        ) : (
          <Text style={styles.placeholder}>Upload Selfie</Text>
        )}
      </View>

      {/* STYLES */}
      <Text style={styles.sectionTitle}>Try Styles</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {STYLES.map(style => (
          <StyleCard
            key={style.id}
            style={style}
            onSelect={() => selectStyle(style)}
          />
        ))}
      </ScrollView>

      {/* SAVE */}
      <TouchableOpacity
        style={styles.saveBtn}
        onPress={() => saveStyle({ id: Date.now() })}
      >
        <Text style={styles.saveText}>Save This Style</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  disclaimer: {
    fontSize: 12,
    color: '#B45309',
    marginBottom: 10,
  },
  previewBox: {
    height: 260,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  selfie: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
  placeholder: {
    color: '#9CA3AF',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  saveBtn: {
    backgroundColor: '#2DD4BF',
    padding: 14,
    borderRadius: 14,
    marginTop: 30,
  },
  saveText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
  },
});
