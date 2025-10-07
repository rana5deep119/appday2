import {View ,Text, ScrollView, StyleSheet} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';


export default function Category() {
  return (
    <View>
     <Text style={{ color: "white", fontSize: 24, fontWeight: "bold", paddingBottom:10, paddingTop:10}} >Popular Categories</Text>

     <ScrollView horizontal={true} style={style.scrollview}>
     <View style={style.box}>
        <Feather name="table" size={45} color="white" />
        <Text  style={style.text}>Chairs</Text>
     </View>
     <View style={style.box}>
        <FontAwesome5 name="chair" size={45} color="white" />
        <Text  style={style.text}>Table</Text>
     </View>
      <View style={style.box}>
        <FontAwesome name="windows" size={45} color="white" />
        <Text  style={style.text}>Window</Text>
     </View>
     <View style={style.box}>
        <FontAwesome5 name="door-open" size={45} color="white" />
        <Text  style={style.text}>Door</Text>
     </View>
     <View style={style.box}>
        <MaterialIcons name="chair" size={45} color="white" />
        <Text  style={style.text}>sofa</Text>
     </View>
     <View style={style.box}>
        <FontAwesome name="bed" size={45} color="white" />
        <Text  style={style.text}>Beds</Text>
     </View>
     <View style={style.box}>
        <MaterialCommunityIcons name="cupboard" size={45} color="white" />
        <Text  style={style.text}>Cupboard</Text>
     </View>
     <View style={style.box}>
        <FontAwesome name="windows" size={45} color="white" />
        <Text  style={style.text}>Window</Text>
     </View>
     <View style={style.box}>
        <FontAwesome5 name="door-open" size={45} color="white" />
        <Text  style={style.text}>Door</Text>
     </View>
     <View style={style.box}>
        <MaterialCommunityIcons name="cupboard" size={45} color="white" />
        <Text  style={style.text}>Cupboard</Text>
     </View>
    
     </ScrollView>

    </View>
  );
}

const style=StyleSheet.create({
    scrollview:{
      
    },
    box:{
     paddingLeft:10,
     paddingRight:10
    },
    text:{
        color:"white"
    }
})