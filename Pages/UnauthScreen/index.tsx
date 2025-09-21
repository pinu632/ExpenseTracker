import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import styles from "./style";
import { useNavigation } from "@react-navigation/native";

export default function ExpenseIntroScreen() {

    const naviagtion = useNavigation();
    return (
        <View style={styles.container}>
            {/* Top Icon */}
            <View style={styles.iconWrapper}>
                <Image
                    source={{ uri: "https://img.icons8.com/ios-filled/100/money.png" }}
                    style={styles.icon}
                />
            </View>

            {/* Title */}
            <Text style={styles.title}>Track your expenses effortlessly</Text>

            {/* Subtitle */}
            <Text style={styles.subtitle}>
                Stay on top of your finances with our intuitive expense tracking app.
                Easily log your spending, categorize transactions, and visualize your
                financial habits.
            </Text>

            {/* Feature Cards */}
            <View style={styles.card}>
                <Image
                    source={{ uri: "https://img.icons8.com/ios-filled/50/expense.png" }}
                    style={styles.cardIcon}
                />
                <View>
                    <Text style={styles.cardTitle}>Log Spending</Text>
                    <Text style={styles.cardText}>Quickly add every transaction.</Text>
                </View>
            </View>

            <View style={styles.card}>
                <Image
                    source={{ uri: "https://img.icons8.com/?size=100&id=o5KsPhFI1L5R&format=png&color=000000" }}
                    style={styles.cardIcon}
                />
                <View>
                    <Text style={styles.cardTitle}>Categorize</Text>
                    <Text style={styles.cardText}>Organize expenses by category.</Text>
                </View>
            </View>

            <View style={styles.card}>
                <Image
                    source={{ uri: "https://img.icons8.com/ios-filled/50/combo-chart.png" }}
                    style={styles.cardIcon}
                />
                <View>
                    <Text style={styles.cardTitle}>Visualize</Text>
                    <Text style={styles.cardText}>See your spending habits.</Text>
                </View>
            </View>

            {/* Buttons */}
            <View style={{ alignItems: "center", marginTop: "auto",width:"100%" }}>
                <TouchableOpacity
                onPress={()=>{
                    naviagtion.navigate("SignUp" as never)
                }}
                 style={styles.getStartedBtn}>
                    <Text style={styles.getStartedText}>Get Started</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.learnMoreBtn}>
                    <Text style={styles.learnMoreText}>Learn More</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
