import { StyleSheet, Text, View } from 'react-native';

export default function ANOTHERTEST() {
    return (
        <View style={styles.container}>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#303030',
    alignItems: 'center',
    justifyContent: 'center',
  },
  txt: {
    color: 'blue',
    fontSize: 20,
  }
});