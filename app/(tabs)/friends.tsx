import React from "react";
import { ScrollView, Image } from "react-native";
import {
    Box,
    VStack,
    HStack,
    Text,
    Input,
    InputField,
    Icon,
    Divider,
    Pressable,
} from "@gluestack-ui/themed";
import { Search, Phone, Video, UserPlus } from "lucide-react-native";

export default function FriendsScreen() {
    // Dữ liệu mẫu danh bạ
    const contacts = [
        { name: "Ái Vân", avatar: "https://i.pravatar.cc/100?img=1" },
        { name: "Ba Nam", avatar: "https://i.pravatar.cc/100?img=2" },
        { name: "Bảo Ngọc", avatar: "https://i.pravatar.cc/100?img=3" },
        { name: "Bee", avatar: "https://i.pravatar.cc/100?img=4" },
        { name: "Boss", avatar: "https://i.pravatar.cc/100?img=5" },
        { name: "Cường", avatar: "https://i.pravatar.cc/100?img=6" },
        { name: "Duy", avatar: "https://i.pravatar.cc/100?img=7" },
    ];

    return (
        <Box flex={1} bg="#f2f2f2">
            {/* Thanh tìm kiếm */}
            <Box bg="#00ADEF" px="$3" py="$3">
                <Input bg="white" borderRadius="$lg" h={40}>
                    <Icon as={Search} color="#999" ml="$2" />
                    <InputField placeholder="Tìm bạn bè, tin nhắn..." />
                </Input>
            </Box>

            {/* Tabs đầu trang */}
            <HStack bg="white" justifyContent="space-around" py="$3">
                {["BẠN BÈ", "NHÓM", "OA"].map((tab, i) => (
                    <Text
                        key={i}
                        color={i === 0 ? "#00ADEF" : "#666"}
                        fontWeight={i === 0 ? "$bold" : "$normal"}
                    >
                        {tab}
                    </Text>
                ))}
            </HStack>

            <Divider />

            {/* Các mục gợi ý */}
            <VStack bg="white" p="$3" space="md">
                <HStack alignItems="center" space="md">
                    <Box
                        h={40}
                        w={40}
                        borderRadius="$full"
                        bg="#EAF7FF"
                        alignItems="center"
                        justifyContent="center"
                    >
                        <Icon as={UserPlus} color="#00ADEF" />
                    </Box>
                    <VStack>
                        <Text fontWeight="$bold">Lời mời kết bạn</Text>
                    </VStack>
                </HStack>

                <HStack alignItems="center" space="md">
                    <Box
                        h={40}
                        w={40}
                        borderRadius="$full"
                        bg="#EAF7FF"
                        alignItems="center"
                        justifyContent="center"
                    >
                        <Icon as={UserPlus} color="#00ADEF" />
                    </Box>
                    <VStack>
                        <Text fontWeight="$bold">Danh bạ máy</Text>
                        <Text color="#888" fontSize="$sm">
                            Các liên hệ có dùng Zalo
                        </Text>
                    </VStack>
                </HStack>
            </VStack>

            <Divider mt="$2" />

            {/* Bộ lọc */}
            <HStack
                bg="white"
                justifyContent="space-around"
                py="$2"
                alignItems="center"
            >
                <Text fontWeight="$bold" color="#00ADEF">
                    Tất cả
                </Text>
                <Divider
                    orientation="vertical"
                    mx="$2"
                    height={15}
                    bg="#ccc"
                    opacity={0.4}
                />
                <Text color="#888">Mới truy cập</Text>
            </HStack>

            {/* Danh sách bạn bè */}
            <ScrollView>
                <VStack bg="white" mt="$1">
                    {contacts.map((c, i) => (
                        <HStack
                            key={i}
                            justifyContent="space-between"
                            alignItems="center"
                            px="$3"
                            py="$2"
                            borderBottomWidth={i === contacts.length - 1 ? 0 : 1}
                            borderColor="#eee"
                        >
                            <HStack alignItems="center" space="md">
                                <Image
                                    source={{ uri: c.avatar }}
                                    style={{
                                        width: 45,
                                        height: 45,
                                        borderRadius: 999,
                                    }}
                                />
                                <Text>{c.name}</Text>
                            </HStack>
                            <HStack space="md">
                                <Pressable>
                                    <Icon as={Phone} color="#00ADEF" />
                                </Pressable>
                                <Pressable>
                                    <Icon as={Video} color="#00ADEF" />
                                </Pressable>
                            </HStack>
                        </HStack>
                    ))}
                </VStack>
            </ScrollView>

            {/* Thanh chữ cái bên phải */}
            <VStack
                position="absolute"
                right={2}
                top="35%"
                space="sm"
                alignItems="center"
            >
                {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((ch) => (
                    <Text key={ch} color="#999" fontSize={10}>
                        {ch}
                    </Text>
                ))}
            </VStack>
        </Box>
    );
}
