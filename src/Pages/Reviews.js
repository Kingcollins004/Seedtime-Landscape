import { Box, Flex, Image, Text, Button } from "@chakra-ui/react";
import React, { useEffect } from "react";
import Footer from "../Components/Footer";
import HeaderTwo from "../Components/HeaderTwo";
import logoC from "../Assets/Svg/logoC.svg";
// import Responsive from "../Utilities/Carousel";

const Reviews = () => {
  useEffect(() => {
    // Scroll to the top of the page when the component mounts
    window.scrollTo(0, 0);
  }, []);
  return (
    <Box position="relative" backgroundColor="#002D3A" color="white">
      <HeaderTwo />
      {/* <Box>
        <Box marginY="5%" textAlign="center">
          <Text fontSize={{ md: "32px", base: "24px" }} fontWeight="600">
            Our Projects Portfolio
          </Text>
          <Text>
            Craft a vision for your outdoor sanctuary with our meticulous design
            process.
          </Text>
        </Box>

        <Box>
          <Responsive />
        </Box>
      </Box> */}

      <Box
        marginX={{ base: "3%", sm: "5%", md: "10%", lg: "15%" }}
        marginY={{ base: "8%", md: "5%" }}
        color="#002D3A"
        borderRadius={{ base: "15px", md: "20px" }}
        backgroundColor="white"
      >
        <Flex
          flexDirection={{ base: "column", md: "row" }}
          alignItems="center"
          justifyContent="center"
          paddingY={{ base: "8%", md: "5%", lg: "3%" }}
          paddingX={{ base: "5%", md: "3%" }}
          gap={{ base: "4", md: "6" }}
        >
          <Box textAlign={{ base: "center", md: "left" }}>
            <Text
              fontSize={{ base: "20px", sm: "24px", md: "28px", lg: "36px" }}
              fontWeight="600"
              lineHeight="1.2"
            >
              Have a project in mind?
            </Text>
            <Text
              fontSize={{ base: "14px", sm: "16px", md: "18px", lg: "20px" }}
              fontWeight="600"
              marginTop="2"
            >
              Schedule a consult.
            </Text>
            <Button
              backgroundColor="#09AD00"
              color="white"
              padding={{ base: "4% 10%", md: "5% 12%" }}
              marginTop={{ base: "4%", md: "3%" }}
              fontSize={{ base: "12px", md: "14px" }}
              borderRadius="8px"
              _hover={{ backgroundColor: "#017931" }}
            >
              Contact Us
            </Button>
          </Box>
          <Flex justifyContent="center" alignItems="center">
            <Image
              width={{ base: "40%", sm: "35%", md: "60%", lg: "70%" }}
              src={logoC}
            />
          </Flex>
        </Flex>
      </Box>
      <Footer />
    </Box>
  );
};

export default Reviews;
