import SvgIcon from '@mui/material/SvgIcon';

const LucideMuiWrapper = (LucideIcon) => {
  const MuiIconComponent = (props) => (
    <SvgIcon 
      component={LucideIcon} 
      inheritViewBox 
      {...props} 
    />
  );
  MuiIconComponent.displayName = `Mui${LucideIcon.displayName || 'Lucide'}Icon`;
  return MuiIconComponent;
};

export default LucideMuiWrapper;