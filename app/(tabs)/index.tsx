import { StyleSheet, View } from 'react-native';

import AboutScreen from '../../AboutScreen';
import AppFooter from '../../AppFooter';
import AppHeader from '../../AppHeader';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <AppHeader />

      <View style={styles.content}>
        <AboutScreen />
      </View>

      <AppFooter />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#495E57',
  },
  content: {
    flex: 1,
  },
});
