import {
  Box,
  Flex,
  Image,
  Text,
  Button,
  Input,
  Textarea,
  AlertDialog,
  AlertDialogBody,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
} from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import Footer from "../Components/Footer";
import HeaderTwo from "../Components/HeaderTwo";
import contactImg1 from "../Assets/Svg/contactImg1.png";
import contactImg2 from "../Assets/Svg/contactImg2.png";
import { useDisclosure } from "@chakra-ui/react";
import caution from "../Assets/Svg/caution.svg";
import success from "../Assets/Svg/successIcon.svg";
// import emailjs from "emailjs-com";

const ContactUs = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const cancelRef = React.useRef();
  const [submit, ] = useState(false);

  // const handleSubmit = () => {
  //   // Prepare the email data
  //   const emailData = {
  //     to_email: "ezecollins004@gmail.com", // Replace with the actual recipient email
  //     from_name: document.getElementById("name").value,
  //     phone_number: document.getElementById("phone").value,
  //     email_address: document.getElementById("email").value,
  //     email_address: document.getElementById("email").value,
  //     email_address: document.getElementById("email").value,
  //     email_address: document.getElementById("email").value,
  //     // Add other fields as needed
  //   };

  //   // Use emailjs to send the email
  //   emailjs
  //     .send(
  //       "your_service_id", // Replace with your Email.js service ID
  //       "your_template_id", // Replace with your Email.js template ID
  //       emailData,
  //       "your_user_id" // Replace with your Email.js user ID
  //     )
  //     .then((response) => {
  //       console.log("Email sent successfully:", response);
  //       setSubmit(true); // Set submit state to true on successful email send
  //       onOpen(); // Open the success modal
  //     })
  //     .catch((error) => {
  //       console.error("Email could not be sent:", error);
  //       // Handle error if needed
  //     });
  // };

  useEffect(() => {
    // Scroll to the top of the page when the component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <Box backgroundColor="#F0FFD0" color="#002D3A">
      <HeaderTwo />
      <Box marginX={{ base: "3%", md: "5%" }} marginY="3%">
        <Flex
          flexDirection={{ base: "column", lg: "row" }}
          gap={{ base: "6", lg: "8" }}
        >
          <Box flex="1">
            <Text fontWeight="600" fontSize={{ base: "16px", md: "18px" }}>
              Contact us
            </Text>
            <Text
              width="100%"
              fontSize={{ base: "12px", md: "13px" }}
              marginTop="2"
            >
              Here is what our clients are saying about seedtime landscaping
              service
            </Text>
            <Box padding={{ base: "4% 0", md: "3% 0" }}>
              <Text
                width={{ base: "100%", md: "90%", lg: "70%" }}
                fontWeight="500"
                fontSize={{ base: "18px", sm: "22px", md: "24px", lg: "28px" }}
                lineHeight="1.3"
              >
                Connecting Dreams to Landscapes: Reach Out to Seedtime
                Landscaping for Your Vision to Blossom
              </Text>
              <Text
                width={{ base: "100%", md: "90%", lg: "70%" }}
                fontSize={{ base: "12px", md: "14px" }}
                marginTop="2"
              >
                We are eager to hear from you and find out how to make your
                outdoor space glow.
              </Text>
            </Box>
            <Box
              borderRadius="10px"
              padding={{ base: "5%", md: "4%" }}
              backgroundColor="white"
            >
              <Text
                fontSize={{ base: "18px", md: "20px", lg: "24px" }}
                padding={{ base: "2% 0", md: "3% 0" }}
                fontWeight="600"
              >
                General Enquiries
              </Text>
              <Input
                id="name"
                marginY={{ base: "5%", md: "2%" }}
                padding={{ base: "8% 3%", md: "5% 2%" }}
                placeholder="Name"
                type="text"
              />
              <Input
                id="phone"
                marginY={{ base: "5%", md: "2%" }}
                padding={{ base: "8% 3%", md: "5% 2%" }}
                placeholder="Phone Number"
                type="phone"
              />
              <Input
                id="email"
                marginY={{ base: "5%", md: "2%" }}
                padding={{ base: "8% 3%", md: "5% 2%" }}
                placeholder="Email address"
                type="email"
              />
              <Input
                id="service"
                marginY={{ base: "5%", md: "2%" }}
                padding={{ base: "8% 3%", md: "5% 2%" }}
                placeholder="Select Service"
              />
              <Textarea
                id="message"
                marginY={{ base: "5%", md: "2%" }}
                height={{ base: "8% 3%", md: "140px" }}
                placeholder="Message - Tell us about your project"
              />
              <Input
                id="how-did"
                marginY={{ base: "5%", md: "2%" }}
                padding={{ base: "8% 3%", md: "5% 2%" }}
                placeholder="How did you hear about us"
              />
              <Box textAlign={{ base: "center", md: "left" }}>
                <Button
                  backgroundColor="#017931"
                  color="white"
                  padding={{ base: "9% 15%", md: "5% 10%" }}
                  onClick={onOpen}
                >
                  Submit
                </Button>
              </Box>
            </Box>
          </Box>

          <AlertDialog
            motionPreset="slideInBottom"
            leastDestructiveRef={cancelRef}
            onClose={onClose}
            isOpen={isOpen}
            isCentered
          >
            <AlertDialogOverlay />

            {submit ? (
              <AlertDialogContent
                marginX="2%"
                paddingTop={{ base: "5%", md: "2%" }}
              >
                <Flex flexDirection="column" alignItems="center">
                  <Image width={{ base: "20%", md: "15%" }} src={success} />
                  <AlertDialogHeader textAlign="center">
                    Success
                  </AlertDialogHeader>
                  <AlertDialogBody textAlign="center">
                    Your inspection application has been sent successfully
                  </AlertDialogBody>
                  <Box padding="5% 0" textAlign="center">
                    <Button
                      onClick={onClose}
                      color="white"
                      backgroundColor="#017931"
                      ml={3}
                    >
                      Return to Dashboard
                    </Button>
                  </Box>
                </Flex>
              </AlertDialogContent>
            ) : (
              <AlertDialogContent
                marginX="2%"
                paddingTop={{ base: "5%", md: "2%" }}
              >
                <Flex flexDirection="column" alignItems="center">
                  <Image width={{ base: "20%", md: "15%" }} src={caution} />
                  <AlertDialogHeader textAlign="center">
                    Are you sure you want to submit
                  </AlertDialogHeader>
                  <AlertDialogBody textAlign="center">
                    You can easily go make and make sure the information
                    provided are correct.
                  </AlertDialogBody>
                  <Box padding="5% 0" textAlign="center">
                    <Button
                      backgroundColor="#FFB445"
                      color="white"
                      ref={cancelRef}
                      onClick={onClose}
                    >
                      Back
                    </Button>
                    <Button
                      // onClick={handleSubmit}
                      color="white"
                      backgroundColor="#017931"
                      ml={3}
                    >
                      Submit
                    </Button>
                  </Box>
                </Flex>
              </AlertDialogContent>
            )}
          </AlertDialog>

          <Box display={{ base: "none", md: "block" }} flex="1" marginLeft="3%">
            <Image src={contactImg1} />
            <Image src={contactImg2} />
          </Box>
        </Flex>
      </Box>
      <Footer />
    </Box>
  );
};

export default ContactUs;
