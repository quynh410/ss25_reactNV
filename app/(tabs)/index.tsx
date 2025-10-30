import React from "react";
import { ScrollView } from "react-native";
import {
  Box,
  VStack,
  HStack,
  Text,
  Input,
  InputField,
  Icon,
  Button,
} from "@gluestack-ui/themed";
import { Search } from "lucide-react-native";

export default function ExploreScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#f2f2f2" }}>
      {/* Thanh tìm kiếm */}
      <Box bg="#00ADEF" px="$3" py="$3">
        <Input bg="white" borderRadius="$lg">
          <Icon as={Search} color="#999" ml="$2" />
          <InputField placeholder="Tìm kiếm" />
        </Input>
      </Box>

      {/* Tiện ích */}
      <Box bg="white" mt="$3" borderRadius="$xl" mx="$2" p="$4">
        <Text fontWeight="$bold" mb="$3">
          Tiện ích cho bạn
        </Text>
        <HStack flexWrap="wrap" justifyContent="space-between">
          {[
            "Shop",
            "Home & Car",
            "Sticker",
            "eGov",
            "ZaloPay",
            "Nạp tiền ĐT",
            "Hóa đơn",
            "Fiza",
          ].map((item, i) => (
            <VStack key={i} alignItems="center" w="22%" mb="$4">
              <Box
                h={50}
                w={50}
                borderRadius="$full"
                bg="#EAF7FF"
                alignItems="center"
                justifyContent="center"
              >
                <Text color="#00ADEF" fontWeight="$bold">
                  {item[0]}
                </Text>
              </Box>
              <Text fontSize={12} mt="$1" textAlign="center">
                {item}
              </Text>
            </VStack>
          ))}
        </HStack>
      </Box>

      {/* Dò vé số */}
      <Box bg="white" mt="$3" borderRadius="$xl" mx="$2" p="$4">
        <HStack justifyContent="space-between" alignItems="center">
          <Text fontWeight="$bold">Dò vé số · Miền Nam</Text>
          <Text color="#FF6B00" fontSize="$sm">
            🔥 Hôm nay
          </Text>
        </HStack>

        <VStack mt="$3" space="md">
          {[
            { name: "Đà Lạt", code: "440765" },
            { name: "Tiền Giang", code: "864379" },
            { name: "Kiên Giang", code: "556519" },
          ].map((item, i) => (
            <HStack
              key={i}
              justifyContent="space-between"
              borderBottomWidth={i < 2 ? 1 : 0}
              borderColor="#eee"
              py="$2"
            >
              <Text>{item.name}</Text>
              <Text color="#FF6B00" fontWeight="$bold">
                {item.code}
              </Text>
            </HStack>
          ))}
        </VStack>

        <Button mt="$3" bg="#FFE6CC" borderRadius="$lg">
          <Text color="#FF6B00" fontWeight="$bold">
            Dò kết quả xổ số hàng ngày · Dò ngay
          </Text>
        </Button>
      </Box>

      {/* Món ngon gần bạn */}
      <Box bg="white" mt="$3" borderRadius="$xl" mx="$2" p="$4" mb="$4">
        <Text fontWeight="$bold" mb="$2">
          Món ngon gần bạn trên Zalo Connect
        </Text>
        <HStack justifyContent="space-between" mt="$2">
          {["Gần bạn", "Thực phẩm", "Đồ ăn vặt", "Đồ uống"].map((item, i) => (
            <VStack key={i} alignItems="center">
              <Box
                h={50}
                w={50}
                borderRadius="$full"
                bg="#EAF7FF"
                alignItems="center"
                justifyContent="center"
              >
                <Text color="#00ADEF" fontWeight="$bold">
                  {item[0]}
                </Text>
              </Box>
              <Text fontSize={12} mt="$1" textAlign="center">
                {item}
              </Text>
            </VStack>
          ))}
        </HStack>
      </Box>
    </ScrollView>
  );
}
