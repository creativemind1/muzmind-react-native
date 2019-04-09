import React from 'react';
import {
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  SafeAreaView,
  View,
  ImageBackground,
  Dimensions,
  AppRegistry,
  StatusBar
} from 'react-native';
import { WebBrowser } from 'expo';
import BgAudio from 'react-native-background-audio'

import { MonoText } from '../components/StyledText';
const { width, height } = Dimensions.get('window');
import Swiper from 'react-native-swiper';
const audio_options = {
  source:{local: require('../assets/music/Kalimba.mp3')}
}
export default class HomeScreen extends React.Component {
 
 static navigationOptions = {
    header: null,
  };
  render() {
    return (
      <SafeAreaView style={styles.container}>
	  
		  <View style={styles.welcomeContainer}>
            <Image
              source={
                __DEV__
                  ? require('../assets/images/muzmind.png')
                  : require('../assets/images/muzmind.png')
              }
              style={styles.welcomeImage} />
			  <View style={styles.getStartedContainer}>   
				<Text style={styles.getStartedText}>
				  Home Screen
				</Text>
			  </View>
          </View> 
		 
		<Swiper showsButtons={false} showsPagination={false}>
           <ImageBackground resizeMode={'cover'} // or cover
          style={{flex: 1, height, width}} // must be passed from the parent, the number may vary depending upon your screen size
          source={require('../assets/images/earth.jpg')}>
				<BgAudio options={audio_options}></BgAudio>
			</ImageBackground>
			
			<ImageBackground resizeMode={'cover'} // or cover
          style={{flex: 1, height, width}} // must be passed from the parent, the number may vary depending upon your screen size
          source={require('../assets/images/waterfall.jpg')}>

			 
			</ImageBackground>
			
			<ImageBackground resizeMode={'cover'} // or cover
          style={{flex: 1, height, width}} // must be passed from the parent, the number may vary depending upon your screen size
          source={require('../assets/images/forest.jpg')}>

			 
			</ImageBackground>
			
			<ImageBackground resizeMode={'cover'} // or cover
          style={{flex: 1, height, width}} // must be passed from the parent, the number may vary depending upon your screen size
          source={require('../assets/images/ocean.jpg')}>

			  
			</ImageBackground>
        </Swiper>       
      </SafeAreaView>
    );
  }
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
	paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0
  },
  developmentModeText: {
    marginBottom: 20,
    color: 'rgba(0,0,0,0.4)',
    fontSize: 14,
    lineHeight: 19,
    textAlign: 'center',
  },
  contentContainer: {
    paddingTop: 30,
  },
  welcomeContainer: {
    alignItems: 'center',
	position: 'absolute',
	left: 5,
	right: 5,
	top: 10,
	zIndex: 100
  },
  welcomeImage: {
    width: 100,
    height: 80,
    resizeMode: 'contain',
  },
  getStartedContainer: {
    alignItems: 'center',
    marginHorizontal: 50,
    color: 'rgba(255,255,255,1)',
  },
  homeScreenFilename: {
    marginVertical: 7,
  },
  codeHighlightText: {
    color: 'rgba(96,100,109, 0.8)',
  },
  codeHighlightContainer: {
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 3,
    paddingHorizontal: 4,
  },
  getStartedText: {
    fontSize: 17,
    color: 'rgba(255,255,255,1)',
    lineHeight: 24,
    textAlign: 'center',
  },
  tabBarInfoContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    ...Platform.select({
      ios: {
        shadowColor: 'black',
        shadowOffset: { height: -3 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 20,
      },
    }),
    alignItems: 'center',
    backgroundColor: '#fbfbfb',
    paddingVertical: 20,
  },
  tabBarInfoText: {
    fontSize: 17,
    color: 'rgba(96,100,109, 1)',
    textAlign: 'center',
  },
  navigationFilename: {
    marginTop: 5,
  },
  helpContainer: {
    marginTop: 15,
    alignItems: 'center',
  },
  helpLink: {
    paddingVertical: 15,
  },
  helpLinkText: {
    fontSize: 14,
    color: '#2e78b7',
  },
  scrollContainer:{
	  position: 'absolute',
	  zIndex: -1
  }
});

AppRegistry.registerComponent('MuzMind', () => Swiper);