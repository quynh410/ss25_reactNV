import React from "react";
import { Box, VStack, HStack, Text, Input, InputField, Icon, Pressable, Avatar, Badge } from "@gluestack-ui/themed";
import { Search, Plus, Pin } from "lucide-react-native";
import { ScrollView } from "react-native";

const messages = [
    {
        id: 1,
        name: "Cloud của tôi",
        message: "Cuộc trò chuyện này đang được ghim",
        avatar: "https://cdn-icons-png.flaticon.com/512/747/747545.png",
        pinned: true,
    },
    {
        id: 2,
        name: "Media Box",
        message: "Zing MP3: [APP] Hãy để KAKA khai...",
        time: "1 phút",
        unread: 1,
        avatar: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png",
    },
    {
        id: 3,
        name: "Thời Tiết",
        message: "Chất lượng không khí Sài Gòn ở...",
        time: "5 giờ",
        unread: 0,
        avatar: "https://cdn-icons-png.flaticon.com/512/1163/1163624.png",
    },
    {
        id: 4,
        name: "Cộng đồng Game Online",
        message: "🎮 Thư Giãn Sảng Khoái Cùng Crazy...",
        time: "T4",
        unread: 2,
        avatar: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png",
    },
    {
        id: 5,
        name: "ZaloPay",
        message: "Bạn có voucher Hóa đơn! Giảm 50K...",
        time: "T2",
        unread: 1,
        avatar: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png",
    },
    {
        id: 6,
        name: "Zalo Sticker",
        message: "ỦA ĐANG CHƠI DZUI TỰ NHIÊN KHỊA?!",
        time: "T2",
        unread: 0,
        avatar: "https://cdn-icons-png.flaticon.com/512/9131/9131529.png",
    },
];

const MessagesScreen = () => {
    return (
        <Box flex={1} bg="$white">
            {/* Header */}
            <Box bg="#0091FF" px="$4" py="$3">
                <HStack alignItems="center" space="sm">
                    <Input flex={1} bg="$white" borderRadius="$full" h={40} px="$3">
                        <Icon as={Search} size="sm" color="#888" />
                        <InputField placeholder="Tìm kiếm" />
                    </Input>
                    <Pressable ml="$2">
                        <Icon as={Plus} size="lg" color="$white" />
                    </Pressable>
                </HStack>
            </Box>

            {/* Body */}
            <ScrollView>
                <VStack space="sm" py="$2">
                    {messages.map((item) => (
                        <HStack
                            key={item.id}
                            alignItems="center"
                            px="$4"
                            py="$2"
                            borderBottomWidth={0.4}
                            borderColor="#eee"
                            bg={item.pinned ? "#F8FAFF" : "$white"}
                        >
                            <Avatar size="md" mr="$3">
                                <Avatar.Image source={{ uri: item.avatar }} />
                            </Avatar>

                            <VStack flex={1}>
                                <HStack alignItems="center" justifyContent="space-between">
                                    <Text fontWeight="$bold">{item.name}</Text>
                                    {item.time && <Text color="#999" fontSize={12}>{item.time}</Text>}
                                </HStack>
                                <Text color="#555" fontSize={13} numberOfLines={1}>
                                    {item.message}
                                </Text>
                            </VStack>

                            {/* Ghim icon */}
                            {item.pinned && (
                                <Icon as={Pin} color="#0091FF" ml="$1" size="sm" />
                            )}

                            {/* Badge tin nhắn chưa đọc */}
                            {item.unread > 0 && (
                                <Badge
                                    bg="$red600"
                                    rounded="$full"
                                    px="$2"
                                    ml="$2"
                                    alignSelf="flex-start"
                                >
                                    <Text color="$white" fontSize={10}>
                                        {item.unread}
                                    </Text>
                                </Badge>
                            )}
                        </HStack>
                    ))}
                </VStack>
            </ScrollView>


        </Box>
    );
};

export default MessagesScreen;
