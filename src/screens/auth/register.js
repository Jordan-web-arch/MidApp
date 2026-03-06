import { useContext, useState } from 'react';
import { Alert, Pressable, StatusBar, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { AppContext } from '../../app/AppProvider';
import { ROUTES } from '../../utils';

const Register = () => {
  const [emailAdd, setEmailAdd] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigation = useNavigation();
  const { register } = useContext(AppContext);

  const onRegister = () => {
    if (!emailAdd.trim() || !password || !confirmPassword) {
      Alert.alert('Missing Details', 'Please complete all fields.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Password Mismatch', 'Password and confirm password must match.');
      return;
    }

    const ok = register(emailAdd, password);
    if (!ok) {
      Alert.alert('Registration Failed', 'Email already exists or input is invalid.');
      return;
    }

    Alert.alert('Success', 'Account created. You can now log in.');
    navigation.navigate(ROUTES.LOGIN);
  };

  return (
    <View className="flex-1 items-center justify-center bg-[#2ea8a2] px-6">
      <StatusBar barStyle="light-content" />
      <View className="absolute right-[-80px] top-[-120px] h-[280px] w-[280px] rounded-full bg-[#86ddd7] opacity-50" />
      <View className="absolute bottom-[-150px] left-[-90px] h-[300px] w-[300px] rounded-full bg-[#1d7f7a] opacity-65" />

      <View className="w-full max-w-[340px] rounded-[14px] border border-white/20 bg-[rgba(45,156,149,0.45)] px-5 py-7">
        <Text className="mb-5 text-center text-[34px] font-bold text-white">
          Register
        </Text>

        <View className="mb-3 rounded-3xl border border-white/25 bg-white/10 px-3.5">
          <TextInput
            placeholder="Email"
            placeholderTextColor="#c9efec"
            value={emailAdd}
            onChangeText={setEmailAdd}
            className="h-11 text-[15px] text-white"
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        <View className="mb-3 rounded-3xl border border-white/25 bg-white/10 px-3.5">
          <TextInput
            placeholder="Password"
            placeholderTextColor="#c9efec"
            value={password}
            onChangeText={setPassword}
            className="h-11 text-[15px] text-white"
            secureTextEntry
          />
        </View>

        <View className="mb-3 rounded-3xl border border-white/25 bg-white/10 px-3.5">
          <TextInput
            placeholder="Confirm Password"
            placeholderTextColor="#c9efec"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            className="h-11 text-[15px] text-white"
            secureTextEntry
          />
        </View>

        <Pressable
          className="mb-4 mt-2 h-11 items-center justify-center rounded-3xl bg-white"
          onPress={onRegister}
        >
          <Text className="text-base font-semibold text-[#1d7f7a]">
            Create Account
          </Text>
        </Pressable>

        <Pressable onPress={() => navigation.navigate(ROUTES.LOGIN)}>
          <Text className="text-center text-[13px] text-white">
            Already have an account? <Text className="font-bold underline">Login</Text>
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default Register;
