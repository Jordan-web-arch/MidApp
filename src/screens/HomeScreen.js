import { useNavigation } from '@react-navigation/native';
import React, { useContext } from 'react';
import { Image, Pressable, StatusBar, Text, View } from 'react-native';
import { AppContext } from '../app/AppProvider';
import { IMG, ROUTES } from '../utils';

const HomeScreen = () => {
  const { currentUser, logout } = useContext(AppContext);
  const navigation = useNavigation();

  return (
    <View className="flex-1 items-center justify-center bg-[#2ea8a2] px-5">
      <StatusBar barStyle="light-content" />
      <View className="absolute right-[-90px] top-[-140px] h-[300px] w-[300px] rounded-full bg-[#86ddd7] opacity-45" />
      <View className="absolute bottom-[-170px] left-[-100px] h-[320px] w-[320px] rounded-full bg-[#1d7f7a] opacity-60" />

      <View className="w-full max-w-[380px] overflow-hidden rounded-[26px] bg-white shadow-2xl">
        <View className="h-[190px] items-center justify-center rounded-b-[50px] bg-[#56c5be]">
          <Image
            source={IMG.LOGO}
            className="h-[210px] w-[210px] rounded-full border-[6px] border-white"
          />
        </View>

        <View className="px-6 pb-6 pt-16">
          <Text className="text-[44px] font-bold text-[#2d4a63]">HOME</Text>
          <Text className="mt-4 text-[22px] font-semibold text-[#2d4a63]">
            Welcome, {currentUser?.email}
          </Text>
          <Text className="mt-3 text-[15px] leading-6 text-[#48627a]">
            You are now logged in. Use the buttons below to continue to profile
            or sign out from the app.
          </Text>

          <Pressable
            className="mt-8 h-12 items-center justify-center rounded-3xl bg-[#2ea8a2]"
            onPress={() => navigation.navigate(ROUTES.PROFILE)}
          >
            <Text className="text-base font-semibold text-white">Go To Profile</Text>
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

export default HomeScreen;
