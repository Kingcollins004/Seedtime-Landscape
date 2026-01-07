import {
  Box,
  Text,
  Image,
  Flex,
  Button,
  useMediaQuery,
} from "@chakra-ui/react";
import React from "react";
import landscapeImg1 from "../Assets/Svg/landscapeImg1.png";
import landscapeImg2 from "../Assets/Svg/landscapeImg2.png";
import landscapeImg3 from "../Assets/Svg/landscapeImg3.png";
import dot from "../Assets/Svg/dot.svg";
import { Link } from "react-router-dom";

const SeedtimeLandscaping = () => {
  const [isMobile] = useMediaQuery("(max-width: 768px)");

  return (
    <Flex
      justifyContent="center"
      flexDirection="column"
      alignItems="center"
      paddingY={{ base: "4%", md: "3%" }}
      paddingX={{ base: "4%", md: "5%" }}
      backgroundColor="#F0FFD0"
      color="#002D3A"
    >
      <Box textAlign="center" paddingX={{ base: "3%", md: "0" }}>
        <Text
          fontWeight="600"
          fontSize={{ base: "20px", md: "24px", lg: "28px" }}
        >
          Seedtime landscaping
        </Text>
        <Text fontSize={{ base: "13px", md: "14px" }} marginTop="2%">
          Crafting outdoor spaces that blend beauty, functionality, and
          sustainability.
        </Text>
      </Box>

      <Flex
        flexDirection={{ base: "column", md: "row" }}
        marginTop="5%"
        alignItems="center"
      >
        <Box margin="0" flex="1.5">
          <Image src={landscapeImg1} />
        </Box>
        <Box
          marginLeft={{ base: "0", md: "10px" }}
          marginTop={{ base: "4%", md: "0" }}
          flex="1"
        >
          <Text
            color="#017931"
            fontSize={{ base: "22px", md: "32px", lg: "40px" }}
            fontWeight="600"
            textAlign={{ base: "center", md: "left" }}
            lineHeight={{ base: "1.3", md: "1.2" }}
          >
            We believe in things well crafted and designed
          </Text>
          <Text
            textAlign={{ base: "center", md: "left" }}
            marginTop="2%"
            fontSize={{ base: "12px", md: "14px" }}
            width={{ base: "100%", md: "80%" }}
          >
            From our meticulous woodwork and custom furniture to carefully
            selected plants and quality materials, we take pride in every
            detail. Our dedication extends to sourcing plants from top
            nurseries, using premium natural materials, and selecting
            furnishings with a keen eye for craft and design.{" "}
          </Text>
          <Flex
            width="100%"
            justifyContent={{ base: "center", md: "flex-start" }}
          >
            <Link to="/book-appointment">
              <Button
                fontSize={{ base: "12px", md: "14px" }}
                fontWeight="500"
                borderRadius="8px"
                backgroundColor="#017931"
                color="white"
                paddingX={{ base: "8%", md: "12%" }}
                paddingY={{ base: "4%", sm: "5%", md: "12%" }}
                marginTop={{ base: "5%", md: "7%" }}
                _hover={{
                  backgroundColor: "#002D3A",
                  color: "white",
                }}
              >
                Book an appointment
              </Button>
            </Link>
          </Flex>
        </Box>
      </Flex>

      <Flex
        flexDirection={{ base: "column-reverse", md: "row" }}
        marginTop="5%"
        alignItems="center"
      >
        <Box
          marginRight={{ base: "0", md: "20px" }}
          marginTop={{ base: "4%", md: "0" }}
          flex="1"
        >
          <Text
            color="#017931"
            fontSize={{ base: "22px", md: "32px", lg: "40px" }}
            fontWeight="600"
            textAlign={{ base: "center", md: "left" }}
            lineHeight={{ base: "1.3", md: "1.2" }}
          >
            You need an awesome backyard
          </Text>
          <Text
            margin="3%"
            textAlign={{ base: "center", md: "left" }}
            fontSize={{ base: "14px", md: "16px" }}
            width={{ base: "100%", md: "80%" }}
            fontWeight={{ base: "500", md: "400" }}
          >
            At seedtime we know you want an awesome background right? your
            problems are:
          </Text>
          <Flex margin="3%">
            <Image marginRight="5px" src={dot} />
            <Text>It’s hard to picture what it looks like.</Text>
          </Flex>
          <Flex margin="3%">
            <Image marginRight="5px" src={dot} />
            <Text>You don’t know what this space could cost.</Text>
          </Flex>
          <Flex margin="3%">
            <Image marginRight="5px" src={dot} />
            <Text>
              You don’t want to live with the regret of doing nothing at all or
              making wrong decisions.
            </Text>
          </Flex>
          <Text textAlign={{ base: "center", md: "left" }} margin="3%">
            We believe you deserve to be proud of your property and we are here
            to help with that process.
          </Text>
          <Flex
            width="100%"
            justifyContent={{ base: "center", md: "flex-start" }}
          >
            <Link to="/book-appointment">
              <Button
                fontSize="16px"
                fontWeight="500"
                borderRadius="10px"
                backgroundColor="#017931"
                color="white"
                paddingX="15%"
                paddingY={{ base: "7%", md: "18%" }}
                marginTop="2%"
                _hover={{
                  backgroundColor: "#002D3A",
                  color: "white",
                }}
              >
                Book an appointment
              </Button>
            </Link>
          </Flex>
        </Box>
        <Box margin="0" flex="1.5">
          <Image src={landscapeImg2} />
        </Box>
      </Flex>

      <Flex
        justifyContent="center"
        width="100%"
        alignItems="center"
        marginTop="5%"
      >
        {isMobile ? (
          <Box>
            <Image src={landscapeImg3} />
            <Text marginTop="3%" fontSize="24px" fontWeight="600" width="100%">
              Maximize the value of your home with seedtime landscaping
            </Text>
            <Text fontSize="16px" width="100%">
              From our meticulous woodwork and custom furniture to carefully
              selected plants and quality materials, we take pride in every
              detail. Our dedication extends to sourcing plants from top
              nurseries, using premium natural materials, and selecting
              furnishings with a keen eye for craft and design.{" "}
            </Text>
          </Box>
        ) : (
          <Box
            height="960px"
            color="white"
            backgroundSize="contain"
            backgroundRepeat="no-repeat"
            backgroundImage={landscapeImg3}
            width="1400px"
          >
            <Text
              marginTop="42%"
              marginLeft="5%"
              fontSize="32px"
              fontWeight="600"
              width="40%"
            >
              Maximize the value of your home with seedtime landscaping
            </Text>
            <Text fontSize="16px" marginLeft="5%" width="40%">
              From our meticulous woodwork and custom furniture to carefully
              selected plants and quality materials, we take pride in every
              detail. Our dedication extends to sourcing plants from top
              nurseries, using premium natural materials, and selecting
              furnishings with a keen eye for craft and design.{" "}
            </Text>
          </Box>
        )}
      </Flex>
    </Flex>
  );
};

export default SeedtimeLandscaping;
