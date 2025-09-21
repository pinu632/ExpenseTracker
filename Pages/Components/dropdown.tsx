import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet, FlatList, Dimensions } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from "react-native-reanimated";
import { ScrollView } from "react-native-gesture-handler";

const { height } = Dimensions.get("window");

interface CustomPickerProps {
    label: string;
    options: string[];
    onSelect?: (value: string) => void;
    color?: string
    fontColor?: string
    width?: number | string
    Icon?: string,
    radius?: any
}

const CustomPicker: React.FC<CustomPickerProps> = ({
    label,
    options,
    onSelect,
    color = "white",
    fontColor = "black",
    width = 200,
    Icon = "select",
    radius = 25

}) => {
    const [selected, setSelected] = useState<string | null>(null);
    const [open, setOpen] = useState<boolean>(false);

    const dropdownHeight = useSharedValue(0);

    const toggleDropdown = () => {
        setOpen((prev) => {
            const nextState = !prev;
            dropdownHeight.value = withTiming(nextState ? 220 : 0, { duration: 300 });
            return nextState;
        });
    };

    const handleSelect = (item: string) => {
        setSelected(item);
        setOpen(false);
        dropdownHeight.value = withTiming(0, { duration: 300 });
        onSelect && onSelect(item);
    };

    const animatedStyle = useAnimatedStyle(() => ({
        height: dropdownHeight.value,
        maxHeight: 300,
        overflow: "hidden",
    }));

    return (
        <View style={{ flex: 1 }}>
            {/* Selector */}

            <Pressable
                style={[styles.selector, { backgroundColor: color, borderRadius: radius }]}
                onPress={toggleDropdown}
            >
                <Feather name={Icon} size={15} color={fontColor} />
                <Text style={{ color: fontColor, fontSize: 13 }}>
                    {selected ? selected : label || "Select..."}
                </Text>
                <Feather
                    name={open ? "chevron-up" : "chevron-down"}
                    size={20}
                    color={fontColor}
                    style={{ marginLeft: 8 }}
                />
            </Pressable>

            {/* Dropdown */}
            {open && (
                <Animated.View
                    style={[
                        styles.dropdown,
                        animatedStyle,
                        { backgroundColor: color },
                    ]}
                >
                    <ScrollView style={{ flexGrow: 1 }}>
                        {options.map((item, index) => (
                            <Pressable key={index} style={styles.item} onPress={() => handleSelect(item)}>
                                <Text style={{ color: fontColor }}>{item}</Text>
                            </Pressable>
                        ))}
                    </ScrollView>
                </Animated.View>
            )}
        </View>
    );
};

export default CustomPicker;

const styles = StyleSheet.create({

    label: { fontSize: 16, marginBottom: 8 },
    selector: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 5,
        padding: 12,



    },
    dropdown: {
        position: "absolute",
        top: 50,
        left: 0,
        right: 0,
        borderRadius: 8,
        maxHeight: 200,
        zIndex: 1000,
    },
    item: {
        padding: 12,

    },
});
