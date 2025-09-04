import { StyleSheet, Text, View } from 'react-native';

export default function TEST() {
    return (
        <View style={styles.container}>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffc038',
    alignItems: 'center',
    justifyContent: 'center',
  },
  txt: {
    color: 'blue',
    fontSize: 20,
  }
});