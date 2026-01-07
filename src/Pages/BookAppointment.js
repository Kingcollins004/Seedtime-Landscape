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
  Select,
} from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import Footer from "../Components/Footer";
import HeaderTwo from "../Components/HeaderTwo";
import { useDisclosure } from "@chakra-ui/react";
import caution from "../Assets/Svg/caution.svg";
import success from "../Assets/Svg/successIcon.svg";
import emailjs from "emailjs-com";

const BookAppointment = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const cancelRef = React.useRef();
  const [submit, setSubmit] = useState(false);

  const handleSubmit = () => {
    // Prepare the email data
    const emailData = {
      to_email: "ezecollins004@gmail.com", // Replace with the actual recipient email
      from_name: document.getElementById("name").value,
      phone_number: document.getElementById("phone").value,
      email_address: document.getElementById("email").value,
      date: document.getElementById("date").value,
      time: document.getElementById("time").value,
      service: document.getElementById("service").value,
      message: document.getElementById("message").value,
      // Add other fields as needed
    };

    // Use emailjs to send the email
    emailjs
      .send(
        "service_q6re50t", // Replace with your Email.js service ID
        "template_4u2h4aa", // Replace with your Email.js template ID
        emailData,
        "Y25BllYFSc1kAvzil" // Replace with your Email.js user ID
      )
      .then((response) => {
        console.log("Email sent successfully:", response);
        setSubmit(true); // Set submit state to true on successful email send
        onOpen(); // Open the success modal
      })
      .catch((error) => {
        console.error("Email could not be sent:", error);
        // Handle error if needed
      });
  };

  useEffect(() => {
    // Scroll to the top of the page when the component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <Box backgroundColor="#002D3A" color="#002D3A">
      <HeaderTwo />
      <Box
        marginX={{ base: "3%", md: "5%" }}
        marginY={{ base: "5%", md: "7%" }}
      >
        <Box
          textAlign="center"
          color="white"
          marginY={{ base: "7%", md: "5%", lg: "3%" }}
          paddingX={{ base: "2%", md: "0" }}
        >
          <Text
            fontSize={{ base: "18px", sm: "22px", md: "24px", lg: "28px" }}
            fontWeight="600"
            lineHeight="1.3"
          >
            Book an Inspection
          </Text>
          <Text
            fontSize={{ base: "12px", sm: "13px", md: "14px" }}
            marginTop="2"
            paddingX={{ base: "3%", md: "10%", lg: "15%" }}
          >
            Get our expert advise on how to transform your outdoor space to
            something amazing
          </Text>
        </Box>
        <Box
          marginX={{ base: "0", sm: "5%", md: "15%", lg: "25%" }}
          borderRadius={{ base: "8px", md: "10px" }}
          padding={{ base: "6%", sm: "5%" }}
          backgroundColor="white"
        >
          <Text
            textAlign="center"
            fontSize={{ base: "13px", sm: "14px", md: "16px", lg: "18px" }}
            padding={{ base: "2% 0", md: "3% 0" }}
            lineHeight="1.4"
          >
            Book for an inspection of your space to begin your outdoor
            transformation journey
          </Text>
          <Box>
            <Text fontSize="16px" fontWeight="600">
              Name
            </Text>
            <Input
              id="name"
              marginY={{ base: "5%", md: "2%" }}
              padding={{ base: "8% 3%", md: "5% 2%" }}
              placeholder="Enter your name"
              type="text"
            />
          </Box>

          <Box>
            <Text fontSize="16px" fontWeight="600">
              Phone Number
            </Text>
            <Input
              id="phone"
              marginY={{ base: "5%", md: "2%" }}
              padding={{ base: "8% 3%", md: "5% 2%" }}
              placeholder="Phone Number"
              type="number"
            />
          </Box>

          <Box>
            <Text fontSize="16px" fontWeight="600">
              Email Address
            </Text>
            <Input
              id="email"
              marginY={{ base: "5%", md: "2%" }}
              padding={{ base: "8% 3%", md: "5% 2%" }}
              placeholder="Email address"
              type="email"
            />
          </Box>

          <Box>
            <Text fontSize="16px" fontWeight="600">
              Date
            </Text>
            <Input
              id="date"
              marginY={{ base: "5%", md: "2%" }}
              padding={{ base: "8% 3%", md: "5% 2%" }}
              type="date"
            />
          </Box>
          <Box>
            <Text fontSize="16px" fontWeight="600">
              Time
            </Text>
            <Select
              id="time"
              marginY={{ base: "5%", md: "2%" }}
              //   padding={{ base: "8% 3%", md: "5% 2%" }}
              placeholder="Select convinient time slot"
              size="xl"
              style={{
                height: "65px",
                fontSize: "16px",
                padding: "0 3%",
                borderRadius: "7px",
              }}
            >
              <option key="option1" value="option1">
                Option 1
              </option>
              <option key="option2" value="option2">
                Option 2
              </option>
              <option key="option3" value="option3">
                Option 3
              </option>
            </Select>
          </Box>

          <Box>
            <Text fontSize="16px" fontWeight="600">
              Landscaping Service
            </Text>
            <Select
              id="service"
              marginY={{ base: "5%", md: "2%" }}
              //   padding={{ base: "8% 3%", md: "5% 2%" }}
              placeholder="Select service"
              size="xl"
              style={{
                height: "65px",
                fontSize: "16px",
                padding: "0 3%",
                borderRadius: "7px",
              }}
            >
              <option key="option1" value="Landscape and maintenance service">
                Landscape and maintenance service
              </option>
              <option key="option2" value="Soft scalping and Mulching">
                Soft scalping and Mulching
              </option>
              <option key="option3" value="Tree Pruning">
                Tree Pruning
              </option>
              <option key="option4" value="Rubbish Removal">
                Rubbish Removal
              </option>
              <option key="option5" value="High Pressure Cleaning">
                High Pressure Cleaning
              </option>
              <option key="option6" value="Fencing">
                Fencing
              </option>
              <option key="option7" value="Concreating">
                Concreating
              </option>
              <option key="option8" value="optPavingion3">
                Paving
              </option>
              <option key="option9" value="Retaining Wall">
                Retaining Wall
              </option>
              <option key="option10" value="Garden Makeover and Upgrades">
                Garden Makeover and Upgrades
              </option>
            </Select>
          </Box>

          <Textarea
            id="message"
            marginY={{ base: "5%", md: "3%" }}
            height={{ base: "150px", md: "140px" }}
            placeholder="Message - Tell us about your project"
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
                  You can easily go back and make sure the information provided
                  is correct.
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
                    onClick={handleSubmit}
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
      </Box>
      <Footer />
    </Box>
  );
};

export default BookAppointment;
