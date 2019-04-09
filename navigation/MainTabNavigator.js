import React from 'react';
import { Platform } from 'react-native';
import { createStackNavigator, createBottomTabNavigator } from 'react-navigation';

import TabBarIcon from '../components/TabBarIcon';
import HomeScreen from '../screens/HomeScreen';
import SleepScreen from '../screens/SleepScreen';
import MeditateScreen from '../screens/MeditateScreen';
import MusicScreen from '../screens/MusicScreen';
import MoreScreen from '../screens/MoreScreen';

const HomeStack = createStackNavigator({
  Home: HomeScreen,
});

HomeStack.navigationOptions = {
  tabBarLabel: 'Home',
  tabBarIcon: ({ focused }) => (
    <TabBarIcon
      focused={focused}
      name={
        Platform.OS === 'ios'
          ? `ios-home${focused ? '' : '-outline'}`
          : 'md-home'
      }
    />
  ),
};

const SleepStack = createStackNavigator({
  Sleep: SleepScreen,
});

SleepStack.navigationOptions = {
  tabBarLabel: 'Sleep',
  tabBarIcon: ({ focused }) => (
    <TabBarIcon
      focused={focused}
      name={Platform.OS === 'ios' ? 'ios-moon' : 'md-moon'}
    />
  ),
};

const MeditateStack = createStackNavigator({
  Meditate: MeditateScreen,
});

MeditateStack.navigationOptions = {
  tabBarLabel: 'Meditate',
  tabBarIcon: ({ focused }) => (
    <TabBarIcon
      focused={focused}
      name={Platform.OS === 'ios' ? 'ios-cloud-circle' : 'md-cloud-circle'}
    />
  ),
};

const MusicStack = createStackNavigator({
  Music: MusicScreen,
});

MusicStack.navigationOptions = {
  tabBarLabel: 'Music',
  tabBarIcon: ({ focused }) => (
    <TabBarIcon
      focused={focused}
      name={Platform.OS === 'ios' ? 'ios-musical-notes' : 'md-musical-notes'}  />
  ),
};

const MoreStack = createStackNavigator({
  More: MoreScreen,
});

MoreStack.navigationOptions = {
  tabBarLabel: 'More',
  tabBarIcon: ({ focused }) => (
    <TabBarIcon
      focused={focused}
      name={Platform.OS === 'ios' ? 'ios-menu' : 'md-menu'}
    />
  ),
};

export default createBottomTabNavigator({
  HomeStack,
  SleepStack,
  MeditateStack,
  MusicStack,
  MoreStack
},{
	 tabBarOptions: {
      activeTintColor: 'white',
      inactiveTintColor: 'gray',
	  labelStyle: {
			fontSize: 12,
			textAlign: 'center'
		},
	  style: {
		backgroundColor: 'transparent',
		borderTopWidth: 0,
		position: 'absolute',
		left: 2,
		right: 2,
		bottom: 8,
		height: 60
		},
    }
});
