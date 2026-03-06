import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CustomButton = ({ label, onPress }) => {
  return (
    <View>
      <TouchableOpacity
        onPress={onPress}
        style={styles.button}
      >
        <View style={styles.buttonContent}>
          <Text style={styles.buttonText}>{label}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    margin: 10,
    backgroundColor: '#2ea8a2',
    borderRadius: 10,
  },
  buttonContent: {
    padding: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 15,
  },
});

export default CustomButton;
