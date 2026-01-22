import { Card, Center, Checkbox, Container, Flex, FormControl, FormLabel, Input, Stack, Text, Button} from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'
const SignUp = () => {
  return (
    <Container> 
        <Center minHeight='100vh'>


    <Card p='6' borderRadius="1rem" maxWidth='456px'>
 <Text textStyle='h1'> Welcome to Crypto App</Text>
 <Text textStyle='p2' color='black.60' mt='4px'> Create a free account by filling data below</Text>
 <Stack spacing='6'> 
    <Flex gap='4' mt='10'> 
        <FormControl> 
        <FormLabel htmlFor='name'> Name</FormLabel>
        <Input name='name' placeholder='Enter your name...'/>
    </FormControl>

     <FormControl> 
        <FormLabel htmlFor='surname'> Surname</FormLabel>
        <Input name='surname' placeholder='Enter your Surname...'/>
    </FormControl>

    </Flex>

       <FormControl> 
        <FormLabel htmlFor='email'> Email</FormLabel>
        <Input name='email' type='email' placeholder='Enter your Email...'/>
    </FormControl>

       <FormControl> 
        <FormLabel htmlFor='password'> Password</FormLabel>
        <Input name='password' type='password' placeholder='Enter your Password...'/>
    </FormControl> 

    <FormControl> 
        <FormLabel htmlFor='repeatpassword'> Repeat Password</FormLabel>
        <Input name='repeatpassword' type='password' placeholder='Enter your Repeat Password...'/>
    </FormControl> 

    <Checkbox> 
     <Text fontSize='p3'> I agree with {" "} <Text as= 'span' color='p.purple'> Terms and Condiiton</Text> </Text>
    </Checkbox>

    <Button> Create Account</Button>
    <Text textStyle='p3' color='black.60' textAlign='center'> 
        Already have an account? <Link to = '/signin'> 
        <Text as='span' color=
        'p.purple'> Login</Text>
        </Link>
    </Text>
    </Stack>

  </Card>
    </Center>

    
    </Container>

  )
}

export default SignUp