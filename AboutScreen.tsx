import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About this app</Text>

      <Text style={styles.subtitle}>
        A simple React Native screen built with core components.
      </Text>

      <Text style={styles.paragraph} numberOfLines={4}>
        Cette application est un projet d’entraînement utilisé pour pratiquer la mise en page, la typographie et la structure des composants en React Native. L’objectif est de comprendre comment les composants View et Text fonctionnent ensemble afin de créer des interfaces utilisateur claires, lisibles et réutilisables.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#F4CE14',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 16,
    color: '#FFFFFF',
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 22,
    color: '#0000FF',
  },
});
