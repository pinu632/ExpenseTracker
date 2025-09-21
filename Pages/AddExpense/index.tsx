// AddExpenseScreen.tsx
import React, { useState } from "react";
import CustomPicker from "../Components/dropdown";
import { addExpense } from "../../src/Controller/expense.controller";
import { Expense } from "../../src/database/expenseQueires";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Platform,
    KeyboardAvoidingView,
    Alert,
    ActivityIndicator
} from "react-native";
import DateTimePicker, {
    DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import Feather from "react-native-vector-icons/Feather";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../src/App";

const AddExpenseScreen: React.FC = () => {
    const [title, setTitle] = useState<string>("");
    const [rupees, setRupees] = useState<string>("");
    const [paise, setPaise] = useState<string>("");
    const [date, setDate] = useState<Date>(new Date());
    const [showDate, setShowDate] = useState<boolean>(false);
    const [time, setTime] = useState<Date>(new Date());
    const [showTime, setShowTime] = useState<boolean>(false);
    const [place, setPlace] = useState<any>("");
    const [category, setCategory] = useState<string>("");
    const [paymentMethod, setPaymentMethod] = useState<string>("");
    const [notes, setNotes] = useState<string>("");
    const [recurring, setRecurring] = useState<string>("No"); // Default to "No"
    const formattedPaise = paise.padStart(2, "0");
    const [loading, setLoading] = useState(false)

    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>()


    const user: any = useSelector((state: any) => state?.user) // Assuming correct Redux state structure
    const id = user.currentUser.id

    const isValidExpense = (): boolean => {
        if (!title.trim()) {
            Alert.alert("Validation Error", "Please enter a title for the expense.");
            return false;
        }
        if (!category.trim()) {
            Alert.alert("Validation Error", "Please select a category.");
            return false;
        }
        if (!paymentMethod.trim()) {
            Alert.alert("Validation Error", "Please select a payment method.");
            return false;
        }
        const totalAmount = parseFloat(`${rupees}.${formattedPaise}`);
        if (isNaN(totalAmount) || totalAmount <= 0) {
            Alert.alert("Validation Error", "Please enter a valid amount.");
            return false;
        }
        return true;
    };

    const handleSave = async () => {
        if (!isValidExpense()) {
            return; // Stop if validation fails
        }

        setLoading(true);

        const expense: Expense = {
            user_id: id,
            title,
            amount: parseFloat(`${rupees}.${formattedPaise}`),
            date: date.toISOString().split("T")[0],
            time: time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            place,
            category,
            payment_method: paymentMethod,
            notes,
            recurring,
        };

        try {
            console.log("Adding expense: ", expense);
            const result = await addExpense(expense);

            if (result.success) {
             
                setTitle("");
                setRupees("");
                setPaise("");
                setCategory("");
                setPaymentMethod("");
                setPlace("");
                setNotes("");
                setRecurring("No"); // Reset to default
                setDate(new Date());
                setTime(new Date());
            } else {
                Alert.alert("Error", result.error || "Failed to add expense.");
            }
        } catch (err) {
            console.error("Error adding expense:", err);
            Alert.alert("Error", "Something went wrong while adding the expense.");
        } finally {
            setLoading(false);
            navigation.reset({
                index: 0,
                routes: [{ name: "Home" }],
            });
            // Navigate back to Home after attempt
        }
    };

    const onDateChange = (_: DateTimePickerEvent, selectedDate?: Date) => {
        setShowDate(false);
        if (selectedDate) setDate(selectedDate);
    };

    const onTimeChange = (_: DateTimePickerEvent, selectedTime?: Date) => {
        setShowTime(false);
        if (selectedTime) setTime(selectedTime);
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.row}>
                    <View style={styles.pickerContainer}>
                        <CustomPicker
                            label="Category"
                            options={[
                                "Food & Dining", "Groceries", "Transportation", "Fuel / Vehicle",
                                "Health & Fitness", "Medical / Healthcare", "Education", "Housing / Rent",
                                "Utilities (Electricity, Water, Internet)", "Entertainment", "Shopping",
                                "Travel", "Personal Care", "Insurance", "Investments", "Savings",
                                "Gifts & Donations", "Bills & Subscriptions", "Kids & Family", "Miscellaneous",
                            ]}
                            color="#fff" // Card background
                            fontColor="#333" // Text color
                            Icon="list"
                            onSelect={(e) => setCategory(e)}

                        />
                    </View>
                    <View style={styles.pickerContainer}>
                        <CustomPicker
                            label="Payment Method"
                            options={["Cash", "UPI", "Net Banking", "Credit Card"]}
                            color="#fff" // Card background
                            fontColor="#333" // Text color
                            Icon="credit-card"
                            onSelect={(e) => setPaymentMethod(e)}

                        />
                    </View>
                </View>
                {/* Header */}
                {/* <View style={styles.header}>
                    <Text style={styles.headerTitle}>Add Expense</Text>
                </View> */}

                {/* Amount */}
                <View style={styles.amountCard}>
                    <Text style={styles.currencySymbol}>₹</Text>
                    <TextInput
                        placeholder="00"
                        placeholderTextColor={"#B0B0B0"} // Light gray for placeholders
                        style={styles.amountInput}
                        keyboardType="numeric"
                        value={rupees}
                        onChangeText={(text) => setRupees(text.replace(/[^0-9]/g, ''))} // Allow only numbers
                    />
                    <Text style={styles.decimalSeparator}>.</Text>
                    <TextInput
                        placeholder="00" // Changed to 00 for consistency
                        placeholderTextColor={"#B0B0B0"}
                        style={styles.amountInputPaise}
                        keyboardType="numeric"
                        value={paise}
                        onChangeText={(text) => setPaise(text.replace(/[^0-9]/g, '').slice(0, 2))} // Max 2 digits
                        maxLength={2}
                    />
                </View>

                {/* Title */}
                <View style={styles.inputCard}>
                    <Feather name="edit-2" size={20} color="#4a90e2" style={styles.icon} />
                    <TextInput
                        placeholder="Title"
                        placeholderTextColor="#B0B0B0"
                        style={styles.input}
                        value={title}
                        onChangeText={setTitle}
                    />
                </View>

                {/* Date & Time */}
                <View style={styles.row}>
                    <TouchableOpacity
                        style={styles.datePickerButton}
                        onPress={() => setShowDate(true)}
                    >
                        <Feather name="calendar" size={20} color="#4a90e2" style={styles.icon} />
                        <Text style={styles.datePickerText}>
                            {date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </Text>
                    </TouchableOpacity>

                    {showDate && (
                        <DateTimePicker
                            value={date}
                            mode="date"
                            display="default"
                            onChange={onDateChange}
                        />
                    )}

                    <TouchableOpacity
                        style={styles.datePickerButton}
                        onPress={() => setShowTime(true)}
                    >
                        <Feather name="clock" size={20} color="#4a90e2" style={styles.icon} />
                        <Text style={styles.datePickerText}>
                            {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </Text>
                    </TouchableOpacity>

                    {showTime && (
                        <DateTimePicker
                            value={time}
                            mode="time"
                            display="default"
                            onChange={onTimeChange}
                        />
                    )}
                </View>

                {/* Place & Recurring */}
                <View style={styles.row}>
                    <View style={styles.inputCardHalf}>
                        <Feather name="map-pin" size={20} color="#4a90e2" style={styles.icon} />
                        <TextInput
                            placeholder="Place"
                            placeholderTextColor="#B0B0B0"
                            style={styles.input}
                            value={place}
                            onChangeText={setPlace}
                        />
                    </View>
                    <View style={styles.pickerContainer}>
                        <CustomPicker
                            label="Recurring"
                            options={["No", "Daily", "Weekly", "Monthly", "Annually"]}
                            color="#fff" // Card background
                            fontColor="#333" // Text color
                            Icon="repeat"
                            onSelect={(e) => setRecurring(e)}
                            radius={12}

                        />
                    </View>
                </View>

                {/* Category & Payment Method */}


                {/* Notes */}
                <View style={styles.notesCard}>
                    <Feather name="file-text" size={20} color="#4a90e2" style={styles.icon} />
                    <TextInput
                        placeholder="Write your notes here..."
                        placeholderTextColor="#B0B0B0"
                        style={styles.notesInput}
                        multiline
                        value={notes}
                        onChangeText={setNotes}
                    />
                </View>

                {/* Save Button */}
                <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={loading}>
                    {loading ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <>
                            <Feather name="plus-circle" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
                            <Text style={styles.saveButtonText}>Add Expense</Text>
                        </>
                    )}
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f0f2f5", // Light gray background
    },
    scrollContent: {
        padding: 20,
    },
    header: {
        marginBottom: 25,
        alignItems: "center",
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: "700",
        color: "#333", // Dark gray for title
    },
    amountCard: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fff", // White card background
        borderRadius: 16,
        paddingVertical: 25,
        marginBottom: 20,
        height: 200
        // elevation: 5,
        // shadowColor: "#000",
        // shadowOffset: { width: 0, height: 4 },
        // shadowOpacity: 0.1,
        // shadowRadius: 8,
    },
    currencySymbol: {
        fontSize: 50,
        color: "#666", // Slightly darker gray for symbol

    },
    amountInput: {
        fontSize: 55,
        color: "#333", // Dark gray for input text
        fontWeight: "bold",
        textAlign: "center",
        minWidth: 80,
        padding: 0, // Remove default padding
    },
    decimalSeparator: {
        fontSize: 50,
        color: "#666",
        marginHorizontal: 2,
        fontWeight: "bold",
    },
    amountInputPaise: {
        fontSize: 55,
        color: "#333",
        fontWeight: "500",
        textAlign: "center",
        minWidth: 60,
        padding: 0, // Remove default padding
    },
    inputCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff", // White card background
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12, // Adjusted padding for better visual balance
        marginBottom: 16,
        elevation: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    inputCardHalf: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff", // White card background
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginRight: 8, // Gap between items in a row
        elevation: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: "#333", // Dark gray for input text
        paddingVertical: 4, // Adjusted vertical padding
        paddingLeft: 12,
    },
    icon: {
        marginRight: 10,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 16,
    },
    datePickerButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff", // White card background
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginHorizontal: 4,
        elevation: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    datePickerText: {
        fontSize: 16,
        color: "#333", // Dark gray for date/time text
        fontWeight: "500",
    },
    pickerContainer: {
        flex: 1,
        marginHorizontal: 4,
        // CustomPicker styles handle its own appearance

    },
    notesCard: {
        flexDirection: "row",
        alignItems: "flex-start",
        backgroundColor: "#fff", // White card background
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 16,
        marginBottom: 20,
        minHeight: 120, // Min height for multi-line notes
        elevation: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,

    },
    notesInput: {
        flex: 1,
        fontSize: 16,
        color: "#333", // Dark gray for notes text
        paddingLeft: 12,
        paddingTop: 0, // Align text to top
        textAlignVertical: "top",
    },
    saveButton: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#4a90e2", // Primary blue accent
        padding: 18,
        borderRadius: 12,
        marginTop: 80,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    saveButtonText: {
        color: "#fff", // White text for button
        fontSize: 18,
        fontWeight: "600",
    },
});

export default AddExpenseScreen;