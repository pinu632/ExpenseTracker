import { StyleSheet } from "react-native";


export const styles = StyleSheet.create({
    container:{
        display:"flex",
       justifyContent:"center",
       padding:20,
        alignItems:"center",
        height:"100%",
        backgroundColor:"white"
    },
    heading:{
        fontSize:30,
        color:"black",
    },
    input:{
        borderWidth:1,
        width:'100%',
        padding:10,
        color:"black",
        marginTop:20,
        borderRadius:10,
        borderColor:"gray"
        
    },
    button:{
        width:"100%",
        fontSize:20,
        padding:10,
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        backgroundColor:"#007bff",
        marginTop:20,
        borderRadius:10,
      
    },
    googleButton:{
        display:"flex",
        flexDirection:"row",
        justifyContent:"center",
        alignItems:"center",
        gap:10,
        borderWidth:1,
        padding:10,
        borderRadius:10,
        width:"100%",
        borderColor:"gray"
    }
})