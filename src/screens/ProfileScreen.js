import { useNavigation } from '@react-navigation/native';
import React, { useContext } from 'react';
import { Pressable, StatusBar, Text, View } from 'react-native';
import { AppContext } from '../app/AppProvider';
import { ROUTES } from '../utils';

const ProfileScreen = () => {
  const navigation = useNavigation();
  const { currentUser, logout } = useContext(AppContext);

  return (
    <View className="flex-1 items-center justify-center bg-[#2ea8a2] px-5">
      <StatusBar barStyle="light-content" />
      <View className="absolute right-[-90px] top-[-140px] h-[300px] w-[300px] rounded-full bg-[#86ddd7] opacity-45" />
      <View className="absolute bottom-[-170px] left-[-100px] h-[320px] w-[320px] rounded-full bg-[#1d7f7a] opacity-60" />

      <View className="w-full max-w-[360px] overflow-hidden rounded-[26px] bg-white shadow-2xl">
        <View className="h-[190px] items-center justify-center rounded-b-[50px] bg-[#56c5be]">
          <View className="h-[210px] w-[210px] items-center justify-center rounded-full border-[6px] border-white bg-[#e8f8f6]">
            <Text className="text-[90px]">👤</Text>
          </View>
        </View>

        <View className="px-6 pb-6 pt-16">
          <Text className="text-[44px] font-bold text-[#2d4a63]">PROFILE</Text>
          <Text className="mt-4 text-[22px] font-semibold text-[#2d4a63]">
            Welcome, {currentUser?.email}
          </Text>
          <Text className="mt-3 text-[15px] leading-6 text-[#48627a]">
            This is your account page. You can go back to home or log out of
            your current session.
          </Text>

          <Pressable
            className="mt-8 h-12 items-center justify-center rounded-3xl bg-[#2ea8a2]"
            onPress={() => navigation.navigate(ROUTES.HOME)}
          >
            <Text className="text-base font-semibold text-white">Back To Home</Text>
          </Pressable>

          <Pressable
            className="mt-3 h-12 items-center justify-center rounded-3xl bg-[#1d7f7a]"
            onPress={logout}
          >
            <Text className="text-base font-semibold text-white">Logout</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default ProfileScreen;
