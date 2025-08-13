import {
  Box,
  Collapse,
  Flex,
  IconButton,
  Text
} from "@chakra-ui/react";
import { AddIcon, MinusIcon } from "@chakra-ui/icons";
import React from "react";

const DiabloAccordion = ({ question, answer, isOpen, onToggle }) => {
  return (
    <Box
      borderBottom="1px solid #E2E8F0"
      py={4}
    >
      <Flex
        justify="space-between"
        align="center"
        cursor="pointer"
        onClick={onToggle}
      >
        <Text fontWeight="normal" fontSize="xl" color="gray.800">
          {question}
        </Text>
        <IconButton
          icon={isOpen ? <MinusIcon /> : <AddIcon />}
          size="sm"
          variant="ghost"
          aria-label="Toggle Answer"
        />
      </Flex>

      <Collapse in={isOpen} animateOpacity>
        <Text mt={2} fontSize="md" color="gray.600" lineHeight="1.7">
          {answer}
        </Text>
      </Collapse>
    </Box>
  );
};

export default DiabloAccordion;
