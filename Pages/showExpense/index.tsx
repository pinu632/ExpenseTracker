// ExpenseDetailsScreen.tsx
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, ActivityIndicator, Image } from "react-native";
import { RouteProp, useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../../src/App";
import Feather from "react-native-vector-icons/Feather";
type ExpenseScreenRouteProp = RouteProp<RootStackParamList, "Expense">;

type Prop = {
    route: ExpenseScreenRouteProp
}

// You'll need to pass the expense ID to this screen,
// e.g., using React Navigation's route.
// For this example, we'll keep the hardcoded ID.
import { getExpenseById } from "../../src/database/expenseQueires";
import { getExpenseIcon } from "../FlatListPage/Util/geticons";
import { StackNavigationProp } from "@react-navigation/stack";

export interface Expense {
    id?: number;
    title: string;
    amount: number;
    user_id: number;
    date: string;
    time?: string;
    place?: string;
    category: string;
    payment_method: string;
    notes?: string;
    recurring?: string;
    created_at?: string;
}

const ExpenseDetailsScreen = ({ route }: Prop) => {
    const [expense, setExpense] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const { id } = route.params

    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>()

    useEffect(() => {
        // In a real app, you would get the expense ID from the navigation route
        // For now, we'll use a hardcoded value.
        getExpenseById(id, (e) => {
            setExpense(e[0]);
            setLoading(false);
        });
    }, []);

    const formatDate = (dateStr: string) => {
        if (!dateStr) return "N/A";
        const date = new Date(dateStr);
        return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    if (loading) {
        return (
            <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color="#4a90e2" />
            </View>
        );
    }

    if (!expense) {
        return (
            <View style={styles.loaderContainer}>
                <Text style={styles.emptyStateText}>Expense not found.</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Pressable onPress={() => {
                    navigation.reset({
                        index: 0,
                        routes: [{ name: "Home" }],
                    });
                }}>
                    <Feather name="arrow-left" size={24} color="#333" />
                </Pressable>
                <Text style={styles.headerTitle}>Expense Details</Text>
                <View style={{ width: 24 }} />
            </View>

            {/* Main Amount and Title Card */}
            <View style={styles.mainCard}>
                <View style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 4
                }}>
                    <Image
                        source={{ uri: getExpenseIcon(expense.title) || getExpenseIcon(expense.category) }}
                        style={{ width: 28, height: 28, resizeMode: "cover" }}
                    />
                    <Text style={styles.mainTitle}>{expense.title}</Text>
                </View>
                <Text style={styles.mainAmount}>₹{expense.amount.toFixed(2)}</Text>
            </View>

            {/* Details Grid */}
            <View style={styles.detailsGrid}>
                <DetailCard label="Date" value={formatDate(expense.date)} icon="calendar" />
                {expense.time && <DetailCard label="Time" value={expense.time} icon="clock" />}
                {expense.place && <DetailCard label="Place" value={expense.place} icon="map-pin" />}
                <DetailCard label="Category" value={expense.category} icon="tag" />
                <DetailCard label="Payment" value={expense.payment_method} icon="credit-card" />
                {expense.recurring && <DetailCard label="Recurring" value={expense.recurring} icon="repeat" />}
                {expense.notes && <DetailCard label="Notes" value={expense.notes} icon="align-left" fullWidth />}
            </View>

            {/* Action Buttons */}
            <View style={styles.buttonRow}>
                <Pressable style={[styles.button, styles.editButton]}>
                    <Feather name="edit-2" size={18} color="#fff" style={{ marginRight: 8 }} />
                    <Text style={styles.buttonText}>Edit</Text>
                </Pressable>
                <Pressable style={[styles.button, styles.deleteButton]}>
                    <Feather name="trash-2" size={18} color="#fff" style={{ marginRight: 8 }} />
                    <Text style={styles.buttonText}>Delete</Text>
                </Pressable>
            </View>
        </View>
    );
};

// Component for a single detail card
const DetailCard: React.FC<{ label: string; value: string; icon: string; fullWidth?: boolean }> = ({ label, value, icon, fullWidth = false }) => (
    <View style={[styles.detailCard, fullWidth && styles.fullWidthCard]}>
        <View style={styles.detailHeader}>
            <Feather name={icon as any} size={18} color="#4a90e2" />
            <Text style={styles.detailLabel}>{label}</Text>
        </View>
        <Text style={styles.detailValue}>{value}</Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffffffff",
        paddingHorizontal: 16,
        paddingVertical: 30
    },
    loaderContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f0f2f5",
    },
    emptyStateText: {
        fontSize: 18,
        color: "#888",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 24,
    },
    headerTitle: {
        flex: 1,
        textAlign: "center",
        fontSize: 20,
        fontWeight: "700",
        color: "#333",
    },
    mainCard: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 24,
        alignItems: "center",
        marginBottom: 20,
        // elevation: 5,
        // shadowColor: "#000",
        // shadowOffset: { width: 0, height: 4 },
        // shadowOpacity: 0.1,
        // shadowRadius: 8,
    },
    mainTitle: {
        fontSize: 24,
        fontWeight: "600",
        color: "#333",
        marginBottom: 8,
        textAlign: "center",
    },
    mainAmount: {
        fontSize: 42,
        fontWeight: "800",
        color: "#4a90e2",
    },
    detailsGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },
    detailCard: {
        width: "48%",
        backgroundColor: "#ffffffff",
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        elevation: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    fullWidthCard: {
        width: "100%",
    },
    detailHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
    },
    detailLabel: {
        fontSize: 14,
        color: "#888",
        fontWeight: "500",
        marginLeft: 8,
    },
    detailValue: {
        fontSize: 18,
        fontWeight: "600",
        color: "#333",
    },
    buttonRow: {
        flexDirection: "row",

        justifyContent: "space-between",
        marginTop: 'auto',
    },
    button: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        borderRadius: 12,
        marginHorizontal: 5,

        elevation: 3,
    },
    editButton: {
        backgroundColor: "#4a90e2",
    },
    deleteButton: {
        backgroundColor: "#e24a4a",
    },
    buttonText: {
        fontWeight: "600",
        color: "#fff",
        fontSize: 16,
    },
});

export default ExpenseDetailsScreen;