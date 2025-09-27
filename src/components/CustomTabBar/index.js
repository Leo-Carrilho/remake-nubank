import { View, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function CustomBar({ state, descriptors, navigation }) {
  return (
    <View style={styles.container}>
       <View style={styles.content}> 
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.buttonTab}
          >
            <View style={{alignItems: 'center', padding: 4}}>
                 <View style={[styles.innerButton, {padding: 8, borderRadius: 99}]}>
                    <MaterialIcons
                    name={options.tabBarIcon} 
                    size={28}
                    color={isFocused ? "#673ab7" : "#222"}
                    />
                </View>
            </View>
          </TouchableOpacity>
        );
      })}
         </View>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
       justifyContent: 'center',
       alignItems: 'center',
       
    },
    content: {
        flexDirection: 'row',
        borderRadius: 99,
        marginBottom: Platform.OS === 'ios' ? 38 : 24,
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'absolute',
        bottom: 0,
        backgroundColor: '#ffffffe6',
        gap: 8,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.80
    },
    buttonTab: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    innerButton: {
        padding: 8,
        borderRadius: 99
    }
});