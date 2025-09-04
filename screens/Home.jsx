import { StyleSheet, Text, View } from 'react-native';

export default function HOME() {
    return (
        <View style={styles.container}>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ff5100',
    alignItems: 'center',
    justifyContent: 'center',
  },
  txt: {
    color: 'blue',
    fontSize: 20,
  }
});