import { Box } from "@mui/material";
import BadgeIcon from "@mui/icons-material/Badge";

const Logo = () => {
  return (
    <Box className="flex items-center gap-3 px-6 py-5">
      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-white shadow-md shadow-indigo-500/20">
        <BadgeIcon fontSize="small" />
      </div>
      <div className="flex flex-col">
        <span className="text-xs font-bold tracking-wider text-indigo-600 uppercase">
          Portal
        </span>
        <h2 className="text-lg font-bold text-slate-800 tracking-tight leading-none">
          EMS By <span className="text-indigo-600 font-extrabold">Sameer</span>
        </h2>
      </div>
    </Box>
  );
};

export default Logo;
