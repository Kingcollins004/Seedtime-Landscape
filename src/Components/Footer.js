import { Box, Button, Flex, Image, Input, Text } from "@chakra-ui/react";
import React from "react";
import line from "../Assets/Svg/lineLong.svg";
import logoC from "../Assets/Svg/logoC.svg";
import facebook from "../Assets/Svg/facebook.svg";
import instagram from "../Assets/Svg/instagram.svg";
import youtube from "../Assets/Svg/youtube.svg";
import pinterest from "../Assets/Svg/pinterest.svg";
import houxx from "../Assets/Svg/houxx.svg";
import tiktok from "../Assets/Svg/tiktok.svg";
import copyright from "../Assets/Svg/copyright.svg";

const Footer = () => {
  return (
    <Box
      backgroundColor="#F0FFD0"
      color="#002D3A"
      paddingX={{ base: "4%", md: "5%" }}
      paddingTop={{ base: "4%", md: "5%" }}
      paddingBottom="2%"
    >
      <Flex
        flexDirection={{ base: "column", md: "row" }}
        paddingX="3%"
        gap={{ base: "6", md: "0" }}
      >
        <Box flex="1">
          <Text
            fontSize={{ base: "20px", sm: "24px", md: "28px", lg: "36px" }}
            fontWeight="600"
            lineHeight="1.2"
          >
            Sign up for our newsletter
          </Text>
          <Text
            width={{ base: "100%", md: "80%" }}
            fontSize={{ base: "12px", sm: "14px", md: "15px", lg: "16px" }}
            marginTop="2%"
          >
            Stay up to date with what’s happening and see our recent works and
            projects
          </Text>
        </Box>

        <Box flex="1">
          <Input
            padding={{ base: "3% 3%", md: "3%" }}
            borderRadius="8px"
            border="1px solid #017931"
            placeholder="Email address"
            fontSize={{ base: "12px", md: "14px" }}
          />
          <Button
            backgroundColor="#017931"
            marginTop="3%"
            padding={{ base: "3% 6%", md: "4% 8%" }}
            borderRadius="8px"
            color="white"
            fontSize={{ base: "12px", md: "14px" }}
            width={{ base: "100%", sm: "auto" }}
          >
            Subscribe
          </Button>
        </Box>
      </Flex>

      <Image width="100%" marginTop="3%" src={line} />

      <Flex
        flexDirection={{ base: "column", md: "row" }}
        marginTop="3%"
        marginX="3%"
      >
        <Box flex="1">
          <Image
            marginBottom="5%"
            width={{ base: "30%", sm: "25%", md: "20%" }}
            src={logoC}
          />
          <Text
            fontSize={{ base: "14px", sm: "16px", md: "18px", lg: "20px" }}
            fontWeight="600"
            marginBottom="2"
          >
            PO Box 26, Strathpine Qld, 4500
          </Text>
          <Text
            fontSize={{ base: "14px", sm: "16px", md: "18px", lg: "20px" }}
            fontWeight="600"
            marginBottom="2"
          >
            (04)02840482
          </Text>
          <Text
            fontSize={{ base: "14px", sm: "16px", md: "18px", lg: "20px" }}
            fontWeight="600"
            marginBottom="2"
          >
            seedtime.landscape@gmail.com
          </Text>
          <Flex marginTop={{ base: "5%", md: "3%" }} gap="2" flexWrap="wrap">
            <Image width={{ base: "32px", md: "auto" }} src={facebook} />
            <Image width={{ base: "32px", md: "auto" }} src={instagram} />
            <Image width={{ base: "32px", md: "auto" }} src={youtube} />
            <Image width={{ base: "32px", md: "auto" }} src={tiktok} />
            <Image width={{ base: "32px", md: "auto" }} src={houxx} />
            <Image width={{ base: "32px", md: "auto" }} src={pinterest} />
          </Flex>
        </Box>

        <Flex
          marginTop={{ base: "5%", md: "0" }}
          flexDirection={{ base: "column", md: "row" }}
          flex="1"
        >
          <Box flex="1">
            <Text fontSize="20px" fontWeight="600">
              Services
            </Text>
            <Text fontSize="14px">Landscape and maintenance service</Text>
            <Text fontSize="14px">Soft scalping and mulching</Text>
            <Text fontSize="14px">Tree pruning</Text>
            <Text fontSize="14px">Rubbish removal</Text>
            <Text fontSize="14px">High pressure cleaning</Text>
            <Text fontSize="14px">Fencing</Text>
            <Text fontSize="14px">Concreting</Text>
            <Text fontSize="14px">Paving</Text>
            <Text fontSize="14px">Retaining wall</Text>
            <Text fontSize="14px">Garden makeover and upgrade</Text>
          </Box>
          <Box flex="1">
            <Text fontSize="20px" fontWeight="600">
              Company
            </Text>
            <Text fontSize="14px">About us</Text>
            <Text fontSize="14px">Services</Text>
            <Text fontSize="14px">Portfolio</Text>
            <Text fontSize="14px">Reviews</Text>
            <Text fontSize="14px">Contact</Text>
            <Text fontSize="14px">Contact</Text>
          </Box>
        </Flex>
      </Flex>

      <Image width="100%" marginTop="3%" src={line} />

      <Box marginTop="2%">
        <Flex
          alignItems={{ base: "center", md: "flex-start" }}
          justifyContent={{ base: "center", md: "flex-start" }}
          width={{ base: "100%", md: "100%" }}
        >
          <Image src={copyright} />
          <Text fontSize={{ base: "12px", md: "14px" }} textAlign="center">
            2023 seedtime landscape | all right reserved | Privacy policy
          </Text>
        </Flex>
      </Box>
    </Box>
  );
};

export default Footer;
