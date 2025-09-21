import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Pressable } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../src/App";
import Feather from "react-native-vector-icons/Feather";
import { getExpenseIcon } from "./Util/geticons";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { getAllExpenses } from "../../src/database/expenseQueires";
const formatDate = (dateString: string) => {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const date = new Date(dateString);
  const day = date.getDate(); // 1-31
  const monthName = months[date.getMonth()]; // 0-11

  return `${day} ${monthName}`;
};

type NavProp = StackNavigationProp<RootStackParamList, "Home">;



const HomePage = () => {

    const user: any = useSelector(state => state?.user)
    const id = user.currentUser.id
    const [expense,setExpense] = useState<any>([])
    

    useEffect(()=>{
         getAllExpenses(id,(e)=>{
           
            setExpense(e)
         })
    },[id])

    const getTotalExpense = ()=>{
        let total = 0;
        for(let item of expense){
            const {amount} = item;
            total+=amount;
        }
        return total;
    }

    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>()
    // const expenses = [
    //     { id: 1, title: "Coffee", time: "Today · 9:30 AM", amount: "5.50", icon: "coffee" },
    //     { id: 2, title: "Groceries", time: "Yesterday · 6:00 PM", amount: "75.20", icon: "shopping-bag" },
    //     { id: 3, title: "Dinner", time: "2 days ago · 8:00 PM", amount: "45.00", icon: "utensils" },
    //     { id: 4, title: "Gas", time: "3 days ago · 10:00 AM", amount: "30.00", icon: "truck" },
    //     { id: 5, title: "Netflix", time: "3 days ago · 10:00 AM", amount: "30.00", icon: "truck" },
    // ];

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={{ paddingHorizontal: 20 }}>
                <View style={styles.header}>
                    <Text style={styles.title}>Expenses</Text>
                    <View style={styles.headerIcons}>
                        <Feather name="user-check" size={26} color="#000" style={{ marginRight: 15 }} />
                        <TouchableOpacity
                            onPress={() => {
                                navigation.navigate("AddExpense" as never)
                            }}
                            style={styles.addBtn}>
                            <Feather name="plus" size={20} color="#fff" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Stats */}
                <View style={styles.statsRow}>
                    <View style={styles.statBox}>
                        <Text style={styles.statLabel}>Total Expenses</Text>
                        <Text style={styles.statValue}>₹{Number(getTotalExpense()).toLocaleString("enIN")}</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={styles.statLabel}>Balance</Text>
                        <Text style={styles.statValue}>₹1,200</Text>
                    </View>
                </View>

                {/* Filters */}
                <View style={styles.filtersRow}>
                    <TouchableOpacity style={styles.filterBtn}>
                        <Text style={styles.filterText}>Date Range</Text>
                        <Feather name="chevron-down" size={16} color="#000" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.filterBtn}>
                        <Text style={styles.filterText}>Expense Type</Text>
                        <Feather name="chevron-down" size={16} color="#000" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.filterBtn}>
                        <Text style={styles.filterText}>Sort</Text>
                        <Feather name="chevron-down" size={16} color="#000" />
                    </TouchableOpacity>
                </View>

            </View>
            {/* Expense List */}
            <ScrollView style={{ marginTop: 10, paddingHorizontal: 20 }}>
                {expense.map((item:any) => (
                    <Pressable
                    onPress={()=>{
                        navigation.navigate('Expense',{
                            id:item.id
                        })
                    }}
                     key={item.id} style={styles.expenseCard}>
                        <View style={styles.expenseIcon}>
                            <Image
                                source={{ uri: getExpenseIcon(item.title) || getExpenseIcon(item.category) }}
                                style={{ width: 24, height: 24, resizeMode: "contain" }}
                            />
                        </View>
                        <View style={styles.expenseInfo}>
                            <Text style={styles.expenseTitle}>{item.title}</Text>
                            <Text style={styles.expenseTime}>{item.time}{"  "}{formatDate(item.date)}</Text>
                        </View>
                        <Text style={styles.expenseAmount}>₹{item.amount}</Text>
                       <View style={styles.payment_method}>
                         <Text style={{
                            color:'#1d1d1dff',
                            fontSize:10
                         }}>{item.payment_method}</Text>
                       </View>
                    </Pressable>
                ))}
            </ScrollView>

            {/* Bottom Navigation */}
            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem}>
                    <Feather name="home" size={22} color="#007bff" />
                    <Text style={styles.navLabelActive}>Dashboard</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Feather name="bar-chart-2" size={22} color="#777" />
                    <Text style={styles.navLabel}>Reports</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Feather name="credit-card" size={22} color="#777" />
                    <Text style={styles.navLabel}>Budget</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Feather name="settings" size={22} color="#777" />
                    <Text style={styles.navLabel}>Settings</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f9f9f9", paddingTop: 40 },
    header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    title: { fontSize: 22, fontWeight: "bold" },
    headerIcons: { flexDirection: "row", alignItems: "center" },
    addBtn: {
        backgroundColor: "#007bff",
        borderRadius: 20,
        padding: 8,
    },
    statsRow: { flexDirection: "row", justifyContent: "space-between", marginVertical: 20 },
    statBox: {
        flex: 1,
        backgroundColor: "#e6f2fb",
        padding: 15,
        marginHorizontal: 5,
        borderRadius: 10,
    },
    statLabel: { fontSize: 14, color: "#555" },
    statValue: { fontSize: 20, fontWeight: "bold", marginTop: 5 },
    filtersRow: { flexDirection: "row", justifyContent: "space-between" },
    filterBtn: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#eee",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    filterText: { fontSize: 14, marginRight: 5 },
    expenseCard: {
        position:'relative',
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        padding: 15,
        marginVertical: 6,
        borderRadius: 10,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    expenseIcon: {
        backgroundColor: "#f2f2f2",
        padding: 12,
        borderRadius: 10,
        marginRight: 12,
    },
    expenseInfo: { flex: 1 },
    expenseTitle: { fontSize: 16, fontWeight: "600" },
    expenseTime: { fontSize: 13, color: "#777", marginTop: 2 },
    expenseAmount: { fontSize: 16, fontWeight: "600", color: 'green' },
    bottomNav: {
        flexDirection: "row",
        justifyContent: "space-around",
        paddingVertical: 12,
        borderTopWidth: 1,
        borderColor: "#ddd",
        backgroundColor: "#fff",
    },
    payment_method:{
        position:'absolute',
        right:15,
        top:4,
        fontSize:10,
        backgroundColor:'#dddfe0ff',
        paddingHorizontal:5,
        paddingVertical:1,
        borderRadius:10,
     
    },
    navItem: { alignItems: "center" },
    navLabel: { fontSize: 12, color: "#777", marginTop: 4 },
    navLabelActive: { fontSize: 12, color: "#007bff", marginTop: 4, fontWeight: "600" },
});

export default HomePage;
