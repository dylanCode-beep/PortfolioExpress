"use client";

import React from 'react'
import {Box,Button,Flex, Heading, HStack, IconButton, useDisclosure, Text, Stack} from '@chakra-ui/react'
import {FaGithub, FaLinkedin } from 'react-icons/fa'
import { motion} from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import Link from 'next/link';

const MotionButton = motion(Button)
const MotionIcon = motion(IconButton)
const MotionText = motion(Text)
export default function  NavBar() {
  const {isOpen, onOpen , onClose} = useDisclosure();
  return (
    <Box px={4}>
      <Flex h={16} alignItems={'center'} justifyContent={'space-between'}>
        <Box fontWeight={'bold'} fontSize={'xl'}>
          Moukoko Nlom E.
        </Box>
        <HStack spacing={8} display={{base:"none", md:"flex"}}>
         <Button as={Link} variant={'ghost'}  bg={'#FAF3C0'}  href='/'><MotionText whileHover={{scale:1.1,bgColor:'#FAF3C0'}} transition={{type:"spring",stiffness:100}} cursor={'pointer'} fontWeight={'bold'} >Accueil</MotionText></Button>
         <Link href='/About'><MotionText whileHover={{scale:1.1,color:"#1A3F80"}} transition={{type:"spring",stiffness:100}} cursor={'pointer'} fontWeight={'bold'} >A propos</MotionText></Link>
         <Link href='/Portfolio'><MotionText whileHover={{scale:1.1,color:"#1A3F80"}} transition={{type:"spring",stiffness:100}} cursor={'pointer'} fontWeight={'bold'} >Portfolio</MotionText></Link>
         <Link href='/Services'><MotionText whileHover={{scale:1.1,color:"#1A3F80"}} transition={{type:"spring",stiffness:100}} cursor={'pointer'} fontWeight={'bold'} >Services</MotionText></Link>
         <Link href='/#contacts'><MotionText whileHover={{scale:1.1,color:"#1A3F80"}} transition={{type:"spring",stiffness:100}} cursor={'pointer'} fontWeight={'bold'} >Contacts</MotionText></Link>
        </HStack>
        <HStack spacing={4} ml={8} display={{base:"none",md:"flex"}}>
        <a href='https://github.com/dylanCode-beep'><FaGithub/></a>
        <a href='https://www.linkedin.com/in/dylan-moukoko-239148363/'><FaLinkedin/></a>
              <Button as={Link} w={'full'} variant={'ghost'} href='/Login' size={'sm'} bg={"#1A3F80"} color={'white'} >Connexion</Button>
        </HStack>
        <IconButton 
        size={'md'} 
        icon={isOpen ? <FiX/> : <FiMenu/>}
        variant={'ghost'}
        aria-label='ouvrir menu' 
        display={{md:"none"}}
        onClick={isOpen ? onClose : onOpen}
        />
      </Flex>

      {isOpen ?(
        <Box pb={4} display={{md:"none"}}>
          <Stack as="nav" spacing={4}>
          <Link href='/'><Text  cursor={'pointer'} fontWeight={'bold'} >Accueil</Text></Link>
          <Link href='/About'><Text  cursor={'pointer'} fontWeight={'bold'} >A propos</Text></Link>
          <Link href='/Portfolio'><Text  cursor={'pointer'} fontWeight={'bold'} >Portfolio</Text></Link>
          <Link href='/Services'><Text  cursor={'pointer'} fontWeight={'bold'} >Services</Text></Link>
          <Link href='/#contacts'><Text  cursor={'pointer'} fontWeight={'bold'} >Contacts</Text></Link>
          <HStack mt={3} spacing={4} justifyContent={'center'}>
          <a href='https://github.com/dylanCode-beep'><FaGithub/></a>
          <a href='https://www.linkedin.com/in/dylan-moukoko-239148363/'><FaLinkedin/></a>
        </HStack>
              <Button as={Link} w={'full'} variant={'ghost'} href='/Login' size={'sm'} bg={"#1A3F80"} color={'white'} >Connexion</Button>
          </Stack>
        </Box>
      ):null}
    </Box>
  );
}