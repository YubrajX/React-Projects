import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ChakraProvider, defaultSystem } from "@chakra-ui/react"
import "@fontsource/ubuntu";
import { theme } from './theme/index.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>


    <ChakraProvider value={defaultSystem} theme={theme}>
      <App /> 
    </ChakraProvider>


  </StrictMode>
)
