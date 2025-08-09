import { icons } from "@/constants/icons";
import { View, Text, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Meditation = () => {
    return (
        <SafeAreaView className="bg-primary flex-1 px-10">
            <View className="flex justify-center items-center flex-1 flex-col gap-5">
                <Image source={icons.meditation} className="size-10" />
                <Text className="text-gray-500 text-base">Meditation</Text>
            </View>
        </SafeAreaView>
    );
};

export default Meditation;