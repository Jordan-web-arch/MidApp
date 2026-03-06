import { StyleSheet, Text, TextInput, View } from 'react-native';

const CustomTextInput = ({
  placeholder,
  label,
  labelStyle,
  value,
  containerStyle,
  textStyle,
}) => {
  return (
    <View style={containerStyle}>
      <Text style={labelStyle}>{label}</Text>
      <TextInput
        placeholder={placeholder}
        onChangeText={value}
        style={[
          textStyle,
          styles.input,
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    width: '80%',
    borderBottomWidth: 1,
  },
});

export default CustomTextInput;
