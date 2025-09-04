import Link from "next/link";
import { Box, Heading, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import Image from "next/image";

export default function Portfoliocomponent(){
 const projets = [
  {
   titre:"Portfolio",
   image:'/images/10150008.jpg',
   description:"Mon site portfolio personnel avec React et Chakra UI",
   link:"#"
  },
  {
   titre:"Blog",
   image:"/images/technologie-communication-icones-symboles-concept.jpg",
   description:"Blog dynamique ave Laravel et React",
   link:"#"
  },
  {
   titre:"E-commerce",
   image:"/images/2085.jpg",
   description:"Application de vente en ligne React + Laravel",
   link:"#"
  },
  {
   titre:"App Mobile",
   image:"/images/2034107.jpg",
   description:"Application mobile developper ave React Native",
   link:"#"
  }
 ]
 return (
  <Box  bgColor={'#fff'}>
   <VStack spacing={4} textAlign={'center'} mt={12}>
    <Heading fontSize={'4xl'} color={'gray.800'}>Mon Portfolio</Heading>
    <Text fontSize={'2xl'} color={'black'} mt={2} mb={2} maxW="600px">
     Decouvez mes projets recents en developpement web, mobile et UX/UI.
    </Text>
   </VStack>
   <SimpleGrid mt={5} columns={{base:1,md:2,lg:3}} spacing={10}>
    {projets.map((projet,index)=>(
      <Box key={index} bg={'#fff'} shadow={'md'} overflow={'hidden'}  _hover={{shadow:"xl", transform:"scale(1.05)",transition:"0.5s"}}>
       <Image src={projet.image} alt={projet.titre} height={600} width={400}/>
       <Box p={6}>
        <Heading fontSize={'xl'} mb={2}>{projet.titre}</Heading>
        <Text color={'gray.600'} mb={4}>{projet.description}</Text>
        <Link href={projet.link} color="teal">Voir le projets</Link>
       </Box>
      </Box>
    ))}
   </SimpleGrid>
  </Box>
 )
}