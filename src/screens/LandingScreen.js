import { useNavigation } from '@react-navigation/native';
import React, { useRef, useState } from 'react';
import {
  Animated,
  Image,
  Pressable,
  StatusBar,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IMG, ROUTES } from '../utils';

const LANDING_SECTIONS = [
  {
    key: 'home',
    label: 'Home',
    title: 'Lastimoso Catering',
    body: 'Welcome to Lastimoso Catering. Discover menu options, browse events, and prepare your booking in a few taps.',
  },
  {
    key: 'foods',
    label: 'Foods',
    title: 'Foods',
    body: 'Sample menu: Bilao packages, premium set meals, party trays, and healthy options tailored to your event size.',
  },
  {
    key: 'events',
    label: 'Events',
    title: 'Events',
    body: 'Sample events: birthday parties, weddings, corporate lunches, and family reunions with complete on-site service.',
  },
  {
    key: 'bookings',
    label: 'Bookings',
    title: 'Bookings',
    body: 'Sample booking flow: choose a package, select date and guest count, then confirm details with our catering team.',
  },
];

const LandingScreen = () => {
  const navigation = useNavigation();
  const { width, height } = useWindowDimensions();
  const isCompact = width < 900;
  const isPhone = width < 640;
  const sectionMinHeight = Math.max(480, Math.floor(height * 0.78));
  const scrollRef = useRef(null);
  const sectionOffsets = useRef({});
  const [headerHeight, setHeaderHeight] = useState(120);
  const [activeSection, setActiveSection] = useState('home');
  const scrollY = useRef(new Animated.Value(0)).current;

  const scrollToSection = sectionKey => {
    const targetY = sectionOffsets.current[sectionKey] ?? 0;
    scrollRef.current?.scrollTo({
      y: Math.max(0, targetY - headerHeight - 12),
      animated: true,
    });
    setActiveSection(sectionKey);
  };

  const onScrollLanding = event => {
    const y = event.nativeEvent.contentOffset.y + headerHeight + 12;
    let currentKey = LANDING_SECTIONS[0].key;

    LANDING_SECTIONS.forEach(section => {
      const sectionY = sectionOffsets.current[section.key] ?? Number.POSITIVE_INFINITY;
      if (y >= sectionY) {
        currentKey = section.key;
      }
    });

    if (currentKey !== activeSection) {
      setActiveSection(currentKey);
    }
  };

  const onPressScrollDown = () => {
    const currentIndex = LANDING_SECTIONS.findIndex(item => item.key === activeSection);
    const nextIndex = Math.min(currentIndex + 1, LANDING_SECTIONS.length - 1);
    scrollToSection(LANDING_SECTIONS[nextIndex].key);
  };

  const getSectionAnimatedStyle = sectionKey => {
    const sectionIndex = LANDING_SECTIONS.findIndex(section => section.key === sectionKey);
    const activeIndex = LANDING_SECTIONS.findIndex(section => section.key === activeSection);
    const previousIndex = activeIndex - 1;

    if (sectionIndex !== previousIndex || activeIndex <= 0) {
      return { opacity: 1, transform: [{ translateY: 0 }] };
    }

    const nextSectionKey = LANDING_SECTIONS[activeIndex].key;
    const nextSectionY = sectionOffsets.current[nextSectionKey] ?? 0;
    const fadeStart = Math.max(0, nextSectionY - headerHeight - 90);
    const fadeEnd = Math.max(fadeStart + 1, nextSectionY - headerHeight + 12);

    return {
      opacity: scrollY.interpolate({
        inputRange: [fadeStart, fadeEnd],
        outputRange: [1, 0],
        extrapolate: 'clamp',
      }),
      transform: [
        {
          translateY: scrollY.interpolate({
            inputRange: [fadeStart, fadeEnd],
            outputRange: [0, -10],
            extrapolate: 'clamp',
          }),
        },
      ],
    };
  };

  return (
    <SafeAreaView className="flex-1 bg-[#f7fbfb]" edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <View className="absolute left-[-120px] top-[120px] h-[280px] w-[280px] rounded-full bg-[#e1f8f6] opacity-90" />
      <View className="absolute bottom-[-120px] right-[-80px] h-[320px] w-[320px] rounded-full bg-[#d6f4f1] opacity-95" />

      <Animated.ScrollView
        ref={scrollRef}
        contentContainerClassName="min-h-full pb-12"
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true, listener: onScrollLanding },
        )}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
        bounces={false}
        overScrollMode="never"
      >
        <View
          className="border-b border-[#dbe6ea] bg-white px-4 pb-4 pt-4"
          onLayout={event => setHeaderHeight(event.nativeEvent.layout.height)}
        >
          <View
            className={`mx-auto w-full max-w-[1300px] ${
              isCompact ? 'gap-4' : 'flex-row items-center justify-between'
            }`}
          >
            <View className="flex-row items-center justify-between">
              <Image
                source={IMG.LOGO}
                className={`${isPhone ? 'h-[52px] w-[52px]' : 'h-[68px] w-[68px]'} rounded-full`}
              />
              {isCompact ? (
                <View className="flex-row gap-2">
                  <Pressable
                    className="h-10 items-center justify-center rounded-xl border border-[#4cbdb6] px-3"
                    onPress={() => navigation.navigate(ROUTES.LOGIN)}
                  >
                    <Text className="text-[14px] font-bold text-[#2ea8a2]">Login</Text>
                  </Pressable>
                  <Pressable
                    className="h-10 items-center justify-center rounded-xl bg-[#2ea8a2] px-3"
                    onPress={() => navigation.navigate(ROUTES.REGISTER)}
                  >
                    <Text className="text-[14px] font-bold text-white">Create</Text>
                  </Pressable>
                </View>
              ) : null}
            </View>

            <View className={`flex-row ${isPhone ? 'flex-wrap gap-2' : 'gap-3'}`}>
              {LANDING_SECTIONS.map(item => (
                <Pressable
                  key={item.key}
                  onPress={() => scrollToSection(item.key)}
                  className={`h-11 items-center justify-center rounded-full px-5 ${
                    activeSection === item.key ? 'bg-[#6bd2cc]' : 'bg-transparent'
                  }`}
                >
                  <Text
                    className={`text-[16px] font-semibold ${
                      activeSection === item.key ? 'text-white' : 'text-[#334e68]'
                    }`}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              ))}
            </View>

            {!isCompact ? (
              <View className="flex-row gap-3">
                <Pressable
                  className="h-12 items-center justify-center rounded-xl border border-[#4cbdb6] px-8"
                  onPress={() => navigation.navigate(ROUTES.LOGIN)}
                >
                  <Text className="text-[18px] font-bold text-[#2ea8a2]">Login</Text>
                </Pressable>
                <Pressable
                  className="h-12 items-center justify-center rounded-xl bg-[#2ea8a2] px-8"
                  onPress={() => navigation.navigate(ROUTES.REGISTER)}
                >
                  <Text className="text-[18px] font-bold text-white">Create Account</Text>
                </Pressable>
              </View>
            ) : null}
          </View>
        </View>

        <View className="items-center px-4 pt-16">
          <Text
            className={`text-center font-extrabold text-[#2ea8a2] ${
              isPhone ? 'text-[44px]' : 'text-[72px]'
            }`}
          >
            Lastimoso Catering
          </Text>
          <Text
            className={`mt-4 max-w-[960px] text-center text-[#37526a] ${
              isPhone ? 'text-[24px] leading-8' : 'text-[40px] leading-[52px]'
            }`}
          >
            Explore sample offers before logging in to manage bookings and operations.
          </Text>
          <Pressable onPress={onPressScrollDown}>
            <Text className={`mt-10 font-bold text-[#334e68] ${isPhone ? 'text-[28px]' : 'text-[52px]'}`}>
              Scroll Down ↓
            </Text>
          </Pressable>
        </View>

        <Animated.View
          onLayout={event => {
            sectionOffsets.current.home = event.nativeEvent.layout.y;
          }}
          className="mx-auto mt-16 w-full max-w-[1100px] rounded-3xl border border-[#d9ebea] bg-white px-6 py-8"
          style={[{ minHeight: sectionMinHeight }, getSectionAnimatedStyle('home')]}
        >
          <Text className="text-[34px] font-bold text-[#2ea8a2]">Home</Text>
          <Text className="mt-2 text-[18px] leading-7 text-[#48627a]">
            {LANDING_SECTIONS[0].body}
          </Text>
        </Animated.View>

        <Animated.View
          onLayout={event => {
            sectionOffsets.current.foods = event.nativeEvent.layout.y;
          }}
          className="mx-auto mt-8 w-full max-w-[1100px] rounded-3xl border border-[#d9ebea] bg-white px-6 py-8"
          style={[{ minHeight: sectionMinHeight }, getSectionAnimatedStyle('foods')]}
        >
          <Text className="text-[34px] font-bold text-[#2ea8a2]">Foods</Text>
          <Text className="mt-2 text-[18px] leading-7 text-[#48627a]">
            {LANDING_SECTIONS[1].body}
          </Text>
          <View className="mt-5 flex-row flex-wrap gap-3">
            {['Classic Bilao', 'Premium Trays', 'Corporate Lunch Sets'].map(item => (
              <View key={item} className="rounded-full bg-[#e8f8f6] px-4 py-2">
                <Text className="font-semibold text-[#2d4a63]">{item}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        <Animated.View
          onLayout={event => {
            sectionOffsets.current.events = event.nativeEvent.layout.y;
          }}
          className="mx-auto mt-8 w-full max-w-[1100px] rounded-3xl border border-[#d9ebea] bg-white px-6 py-8"
          style={[{ minHeight: sectionMinHeight }, getSectionAnimatedStyle('events')]}
        >
          <Text className="text-[34px] font-bold text-[#2ea8a2]">Events</Text>
          <Text className="mt-2 text-[18px] leading-7 text-[#48627a]">
            {LANDING_SECTIONS[2].body}
          </Text>
          <View className="mt-5 gap-3">
            <Text className="text-[16px] text-[#37526a]">Sample event package A: 50 pax, buffet setup, service crew.</Text>
            <Text className="text-[16px] text-[#37526a]">Sample event package B: 100 pax, premium menu, full setup.</Text>
          </View>
        </Animated.View>

        <Animated.View
          onLayout={event => {
            sectionOffsets.current.bookings = event.nativeEvent.layout.y;
          }}
          className="mx-auto mt-8 w-full max-w-[1100px] rounded-3xl border border-[#d9ebea] bg-white px-6 py-8"
          style={[{ minHeight: sectionMinHeight }, getSectionAnimatedStyle('bookings')]}
        >
          <Text className="text-[34px] font-bold text-[#2ea8a2]">Bookings</Text>
          <Text className="mt-2 text-[18px] leading-7 text-[#48627a]">
            {LANDING_SECTIONS[3].body}
          </Text>
          <View className="mt-5 gap-2">
            {['1. Choose your menu package', '2. Select date and location', '3. Confirm guest count and contact details'].map(item => (
              <Text key={item} className="text-[16px] text-[#37526a]">{item}</Text>
            ))}
          </View>
        </Animated.View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
};

export default LandingScreen;
