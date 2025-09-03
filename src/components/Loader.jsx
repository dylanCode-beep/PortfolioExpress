import {Box, Spinner,Center} from '@chakra-ui/react'


export default function Loader() { 
 return (
  <Center h="100vh" w="100vw">
   <Spinner size={'xl'}/>
  </Center>
 );
}