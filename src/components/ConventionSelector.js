import { Box, Radio, RadioGroup, Stack, Alert, AlertIcon, AlertTitle, AlertDescription, Heading } from '@chakra-ui/react';
import { useConvention } from '../context/ConventionContext';

const ConventionSelector = () => {
  const { convention, setConvention } = useConvention();

  return (
    <Box p="3" mb="3" borderWidth="1px" borderRadius="md" boxShadow="sm">
      <Heading size="md" mb="3">Convención de Representación</Heading>
      <RadioGroup onChange={setConvention} value={convention} mb="4">
        <Stack direction="row" spacing={5}>
          <Radio value="internet">Internet</Radio>
          <Radio value="stallings">Stallings</Radio>
        </Stack>
      </RadioGroup>

      {convention === 'internet' ? (
        <Alert status="info" borderRadius="md">
          <AlertIcon />
          <Box flex="1">
            <AlertTitle>Convención Internet</AlertTitle>
            <AlertDescription display="block">
              • La palabra se representa de izquierda a derecha.<br/>
              • Los bits de paridad se nombran P1, P2 y P4.
            </AlertDescription>
          </Box>
        </Alert>
      ) : (
        <Alert status="success" borderRadius="md">
          <AlertIcon />
          <Box flex="1">
            <AlertTitle>Convención Stallings</AlertTitle>
            <AlertDescription display="block">
              • La palabra se representa comenzando por el bit menos significativo.<br/>
              • Los bits de control se nombran C1, C2 y C4.<br/>
              • El algoritmo del Código de Hamming no cambia; únicamente cambia la representación visual.
            </AlertDescription>
          </Box>
        </Alert>
      )}
    </Box>
  );
};

export default ConventionSelector;
