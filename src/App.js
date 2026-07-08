import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Box, ChakraProvider, theme } from '@chakra-ui/react';
import Header from './components/Header';
import Footer from './components/Footer';
import Encoder from './routes/Encoder';
import Decoder from './routes/Decoder';
import Learn from './routes/Learn';
import React from 'react';
import { ConventionProvider } from './context/ConventionContext';
import ConventionSelector from './components/ConventionSelector';

function App() {
  return (
    <HashRouter>
      <ChakraProvider theme={theme}>
        <ConventionProvider>
          <Header />
          <Box as="main" p={4} minH="calc(100vh - 70px - 70px)">
            <ConventionSelector />
            <Routes>
              <Route exact path="/learn" element={<Learn />} />
              <Route exact path="/heyming" element={<Encoder />} />
              <Route exact path="/decoder" element={<Decoder />} />
              <Route
                exact
                path="*"
                element={<Navigate to="/heyming" replace />}
              />
            </Routes>
          </Box>
          <Footer />
        </ConventionProvider>
      </ChakraProvider>
    </HashRouter>
  );
}

export default App;
