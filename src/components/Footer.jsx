"use client";
import { Box, Container, Divider, HStack, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import React, { use } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";
import Link from "next/link";

export default function Footer(){
 return (
  <Box bg={'#1A202C'} color={'#F7FAFC'} mt={20}>
   <Container as={Stack} maxW="6xl" py={10}>
    <SimpleGrid columns={{base:1,sm:2,md:4}} spacing={4} textAlign={{base:"center",md:"left"}}>
     <Stack spacing={4}>
      <Text fontSize="xl" fontWeight={'bold'}>
       M.Dylan
      </Text>
      <Text fontSize="sm" fontWeight={'bold'}>
       Contruisons ensembles des experiences digitales modernes.
      </Text>
     </Stack>
     <Stack align={{base:"center",md:"flex-start"}}>
      <Text fontWeight="600" mt={2}>Liens Rapides</Text>
      <Link href="/">Accueil</Link>
      <Link href="/about">A propos</Link>
      <Link href="/portfolio">Portofolio</Link>
      <Link href="/#contacts">Contacts</Link>
      <Link href="/services">Mes Services</Link>
     </Stack>
     <Stack align={{base:"center",md:"flex-start"}}>
      <Text fontWeight="600" mb={2}>Ressources</Text>
      <Link href="/">Blog</Link>
      <Link href="/">FAQ</Link>
      <Link href="/">Support</Link>
      <Link href="/">Confidentialité</Link>
     </Stack>

     <Stack align={{base:"center",md:"flex-start"}}>
      <Text fontWeight="600" mb={2}>Suivez-Moi</Text>
      <HStack spacing={4}>
      <a href='https://github.com/dylanCode-beep'><FaGithub/></a>
      <a href='https://www.linkedin.com/in/dylan-moukoko-239148363/ '><FaLinkedin/></a>
      <a href="https://wa.me/23769619729"><FaWhatsapp/></a>
      </HStack>
     </Stack>
    </SimpleGrid>
    <Divider my={6} borderColor={'gray.300'}/>
    <Text fontSize={'sm'} textAlign={'center'}>
     {new Date().getFullYear()} M.Dylan. Tous droits reserves.
    </Text>
   </Container>
  </Box>
 );
}