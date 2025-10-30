import { SvgIcon } from '@mui/material';
import { IconPlus } from './components/ui/icons';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import colors from 'tailwindcss/colors';
import Button from '@mui/material/Button';




function App() {

  return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', gap: '2rem', flexDirection: 'row' }}>
        <Typography variant='h4'>
          <SvgIcon sx={{color: colors.orange[600]}} fontSize='large'><IconPlus/></SvgIcon> Hello World :) 
          </Typography>
        <Button variant="contained" sx={{bgcolor: colors.orange[600]}} startIcon={<IconPlus sx={{ color: colors.white}} />}> Teste </Button>
        </Box>
      

  )
}

export default App
