import { View, Text, Image, ScrollView,StyleSheet  } from 'react-native';


export default function Cards() {
  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.title}>New Arrival</Text>
        <Text style={styles.viewAll}>View All</Text>
      </View>
      <ScrollView >
        <View style={styles.grid}>
          <View style={styles.card}>
            <Image style={styles.image} source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrf_gL61PZXI2vp0T40OCVCNYVz5mNSolfRA&s" }} />
            <Text>Product Name</Text>
            <Text>$100</Text>
          </View>
          <View style={styles.card}>
            <Image style={styles.image} source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrf_gL61PZXI2vp0T40OCVCNYVz5mNSolfRA&s" }} />
            <Text>Product Name</Text>
            <Text>$100</Text>
        </View>
          <View style={styles.card}>
          <Image style={styles.image} source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrf_gL61PZXI2vp0T40OCVCNYVz5mNSolfRA&s" }} />
            <Text>Product Name</Text>
            <Text>$100</Text>
          </View>
          <View style={styles.card}>
          <Image style={styles.image} source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrf_gL61PZXI2vp0T40OCVCNYVz5mNSolfRA&s" }} />
            <Text>Product Name</Text>
           <Text>$100</Text>
          </View>
          <View style={styles.card}>
            <Image style={styles.image} source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrf_gL61PZXI2vp0T40OCVCNYVz5mNSolfRA&s" }} />
            <Text>Product Name</Text>
            <Text>$100</Text>
          </View>
          <View style={styles.card}>
            <Image style={styles.image} source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrf_gL61PZXI2vp0T40OCVCNYVz5mNSolfRA&s" }} />
            <Text>Product Name</Text>
            <Text>$100</Text>
        </View>
        </View>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  header:{
    flexDirection:'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  title:{
    fontWeight:'bold',
    fontSize:18,
    color:"white"
  },
  viewAll:{
    color:'gray',
  },
  grid:{
    flexDirection: 'row',
    flexWrap:'wrap',
    justifyContent:'space-between',
  },
  card:{
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    width: '48%', 
    marginBottom: 12,
  },
  image:{
    height: 80,
    width: 80,
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: '#ccc',
  },
});