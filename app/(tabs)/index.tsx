import { StyleSheet } from 'react-native';
import {Text, View , Image} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';
import Category from '@/components/categories';
import Cards from '@/components/Cards';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <FontAwesome5 name="hamburger" size={24} color="white" />
        <Text style={styles.text}>FurniCraft</Text>
        <View style={styles.btns}>
          <Feather name="search" size={24} color="white" />
          <Ionicons name="cart" size={24} color="white" />
        </View>
      </View>
      <Image source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzLXw4CxL7ycSMtNAr5jMB3iDSLew6yfUMEQ&s"}} style={styles.image} />
    <Category/>
    <Cards/>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safeArea:{

    backgroundColor:'#222',
  },
  container:{
    flexDirection:'row',
    flex: 1,
    justifyContent: 'space-around'
  },
  text:{
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  btns:{
    flexDirection:'row',
    gap: 10,
  },
  image:{
    height:200,
    width:'100%'
    
  }
});