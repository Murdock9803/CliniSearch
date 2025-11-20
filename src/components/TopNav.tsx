import { Search, Mic} from 'lucide-react';
import logoimg from '../assets/clinisearch-logo.png';

export function TopNav() {
  return (
    <div className="h-16 glass-strong border-b border-white border-opacity-5 fixed top-0 left-0 lg:left-20 right-0 z-10 flex items-center px-4 lg:px-6 gap-4">
      <div className="flex items-center gap-3 ml-12 lg:ml-0">
        <div className="w-10 h-10 rounded-lg  flex items-center justify-center transition-transform hover:scale-105">
          <img src={logoimg} alt="" />
        </div>
        <div className="hidden md:block">
          <h4 className="text-white">CliniSearch - Your Smart AI HealthCare Browser</h4>
          <p className="text-[#B8C5D3] text-xs">v2.1.3</p>
        </div>
      </div>
      
      <div className="flex-1 max-w-2xl lg:ml-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B8C5D3]" />
          <input
            type="text"
            placeholder="Search or enter command..."
            className="w-full h-11 pl-12 pr-12 rounded-xl glass border border-white border-opacity-10 text-white placeholder-[#B8C5D3] focus:outline-none focus:border-[#00E5C1] focus:border-opacity-50 transition-all"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-opacity-10 hover:bg-opacity-20 flex items-center justify-center transition-all hover:scale-105 cursor-pointer">
            <Mic className="w-4 h-4 text-[#00E5C1]" />
          </button>
        </div>
      </div>
    </div>
  );
}