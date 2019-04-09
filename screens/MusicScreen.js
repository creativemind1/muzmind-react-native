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
  FlatList
} from 'react-native';
import { WebBrowser } from 'expo';
import ScrollableTabView, { ScrollableTabBar, } from 'react-native-scrollable-tab-view';

import { MonoText } from '../components/StyledText';

export default class HomeScreen extends React.Component {
  static navigationOptions = {
    header: null,
  };
  
  state = {
      names: [
         {'name': 'Ben', 'id': 1},
         {'name': 'Susan', 'id': 2},
         {'name': 'Robert', 'id': 3},
         {'name': 'Mary', 'id': 4},
         {'name': 'Daniel', 'id': 5},
         {'name': 'Laura', 'id': 6},
         {'name': 'John', 'id': 7},
         {'name': 'Debra', 'id': 8},
         {'name': 'Aron', 'id': 9},
         {'name': 'Ann', 'id': 10},
         {'name': 'Steve', 'id': 11},
         {'name': 'Olivia', 'id': 12}
      ]
   }

  render() {
    return (
      <SafeAreaView style={styles.container}>
          <View style={styles.welcomeContainer}>
			  <View style={styles.getStartedContainer}>   
				<Text style={styles.getStartedText}>
				  Music Screen
				</Text>
			  </View>
          </View> 
		<ScrollableTabView
			style={{top: 60, }}
			initialPage={0}
			renderTabBar={() => <ScrollableTabBar />}>
			<View tabLabel='Tab #1'>
				<ScrollView>
               {
                  this.state.names.map((item, index) => (
                     <View key = {item.id} style = {styles.item}>
                        <Text style={styles.whiteText}>{item.name}</Text>
                     </View>
                  ))
               }
            </ScrollView>
			</View>
			<Text tabLabel='Tab #2 word word'>favorite</Text>
			<Text tabLabel='Tab #3 word word word'>project</Text>
			<Text tabLabel='Tab #4 word word word word'>favorite</Text>
			<Text tabLabel='Tab #5'>project</Text>
		  </ScrollableTabView>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  }, 
  welcomeContainer: {
    alignItems: 'center',
	position: 'absolute',
	left: 5,
	right: 5,
	top: 40
  },
  getStartedContainer: {
    width: 400,
    height: 80,
    resizeMode: 'contain',
    alignItems: 'center',
    color: 'rgba(0,0,0,1)',
  },
  getStartedText: {
    fontSize: 17,
    color: 'rgba(0,0,0,1)',
    lineHeight: 24,
    textAlign: 'center',
  },
   item: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 30,
      margin: 2,
      borderColor: '#fff',
      borderWidth: 1,
      backgroundColor: '#000'
   },
   whiteText:{
	  color: 'rgba(255,255,255,1)',
	}
});
