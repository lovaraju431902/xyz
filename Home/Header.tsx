// 'use client';

// import React, { useState } from 'react';
// import { Search, ChevronDown, Shield, ShieldCheck, Globe, AlertCircle } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger, DropdownMenuItem } from '@/components/ui/dropdown-menu';
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
// import { Toggle } from '@/components/ui/toggle';

// export default function Header() {
//   const [vpnEnabled, setVpnEnabled] = useState(false);
//   const [torEnabled, setTorEnabled] = useState(false);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [openCategories, setOpenCategories] = useState(false);

//   const categories = [
//     'All', 'Amateur', 'Anal', 'Big Tits', 'Blowjob', 'Creampie',
//     'MILF', 'Teen', 'Lesbian', 'Asian', 'Ebony', 'BBW',
//     'POV', 'Public', 'Hentai', 'VR', 'Fetish', 'Gangbang',
//     'Threesome', 'Squirt', 'Interracial', 'Latina', 'Redhead'
//   ];

//   return (
//     <>
//       <header className="bg-pink-100/70 backdrop-blur-md border-b border-pink-200 sticky top-0 z-50 shadow-sm">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16 sm:h-20 gap-4">

//             {/* Logo - Fixed size */}
//             <div className="flex-shrink-0">
//               <img
//                 src="/images/llogo.png"
//                 alt="PORN-TUBE Lusty Vibes"
//                 className="h-12 sm:h-14 w-auto object-contain"
//               />
//             </div>

//             {/* Center: Search + Categories */}
//             <div className="flex-1 flex items-center gap-3 max-w-3xl mx-auto">
//               {/* Search Bar - Responsive width */}
//               <div className="relative flex-1">
//                 <Input
//                   type="text"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Search videos..."
//                   className="w-full pl-10 pr-12 py-6 text-base bg-white/90 border-pink-300 focus:border-pink-500"
//                 />
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
//                 <Button
//                   size="icon"
//                   className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 rounded-lg bg-pink-500 hover:bg-pink-600"
//                 >
//                   <Search className="w-5 h-5" />
//                 </Button>
//               </div>

//               {/* Categories Dropdown */}
//               <DropdownMenu open={openCategories} onOpenChange={setOpenCategories}>
//                 <DropdownMenuTrigger asChild>
//                   <Button variant="outline" className="hidden sm:flex items-center gap-2 border-pink-200 hover:border-pink-400 bg-white/80">
//                     Categories
//                     <ChevronDown className={`w-4 h-4 transition-transform ${openCategories ? 'rotate-180' : ''}`} />
//                   </Button>
//                 </DropdownMenuTrigger>

//                 {/* Mobile: Show as small button */}
//                 <Button
//                   variant="outline"
//                   size="icon"
//                   className="sm:hidden border-pink-200 hover:border-pink-400 bg-white/80"
//                   onClick={() => setOpenCategories(!openCategories)}
//                 >
//                   <ChevronDown className={`w-5 h-5 transition-transform ${openCategories ? 'rotate-180' : ''}`} />
//                 </Button>

//                 <DropdownMenuContent align="center" className=" sm:w-64 max-h-96 overflow-y-auto bg-white/95 backdrop-blur-md border-pink-200">
//                   <div className="flex flex-col py-2">
//                     {categories.map((cat) => (
//                       <DropdownMenuItem
//                         key={cat}
//                         className="justify-start text-sm font-medium cursor-pointer hover:bg-pink-200 hover:text-pink-700 py-2.5"
//                         onSelect={() => setOpenCategories(false)}
//                       >
//                         {cat}
//                       </DropdownMenuItem>
//                     ))}
//                   </div>
//                 </DropdownMenuContent>
//               </DropdownMenu>
//             </div>

//             {/* Right: VPN & Tor - Toggle on mobile, Button on desktop */}
//             <TooltipProvider>
//               <div className="flex items-center gap-3">

//                 {/* VPN */}
//                 <Tooltip>
//                   <TooltipTrigger asChild>
//                     <div>
//                       {/* Desktop: Full Button */}
//                       <Toggle
//                         pressed={vpnEnabled}
//                         onPressedChange={setVpnEnabled}
//                         className="hidden sm:flex items-center gap-2 px-4 py-2.5 data-[state=on]:bg-green-500/20 data-[state=on]:text-green-700 data-[state=on]:border-green-400 border"
//                       >
//                         {vpnEnabled ? <ShieldCheck className="w-5 h-5" /> : <Shield className="w-5 h-5" />}
//                         <span className="font-medium">VPN {vpnEnabled ? 'ON' : 'OFF'}</span>
//                       </Toggle>

//                       {/* Mobile: Compact Toggle Icon */}
//                       <Toggle
//                         pressed={vpnEnabled}
//                         onPressedChange={setVpnEnabled}
//                         size="sm"
//                         className="sm:hidden data-[state=on]:bg-green-500/20 data-[state=on]:border-green-400"
//                         aria-label="Toggle VPN"
//                       >
//                         <Shield className="w-5 h-5" />
//                       </Toggle>
//                     </div>
//                   </TooltipTrigger>
//                   <TooltipContent side="bottom" className="bg-black/90 text-white text-xs">
//                     <p>Encrypts your connection – hides IP from ISP</p>
//                   </TooltipContent>
//                 </Tooltip>

//                 {/* Tor */}
//                 <Tooltip>
//                   <TooltipTrigger asChild>
//                     <div className="relative">
//                       {/* Desktop */}
//                       <Toggle
//                         pressed={torEnabled}
//                         onPressedChange={setTorEnabled}
//                         className="hidden sm:flex items-center gap-2 px-4 py-2.5 data-[state=on]:bg-purple-500/20 data-[state=on]:text-purple-700 data-[state=on]:border-purple-400 border relative"
//                       >
//                         <Globe className="w-5 h-5" />
//                         <span className="font-medium">Tor {torEnabled ? 'ON' : 'OFF'}</span>
//                         {torEnabled && <AlertCircle className="w-4 h-4 text-yellow-600 absolute -top-1 -right-1" />}
//                       </Toggle>

//                       {/* Mobile */}
//                       <Toggle
//                         pressed={torEnabled}
//                         onPressedChange={setTorEnabled}
//                         size="sm"
//                         className="sm:hidden data-[state=on]:bg-purple-500/20 data-[state=on]:border-purple-400 relative"
//                         aria-label="Toggle Tor"
//                       >
//                         <Globe className="w-5 h-5" />
//                         {torEnabled && <AlertCircle className="w-4 h-4 text-yellow-600 absolute -top-1 -right-1" />}
//                       </Toggle>
//                     </div>
//                   </TooltipTrigger>
//                   <TooltipContent side="bottom" className="bg-black/90 text-white text-xs">
//                     <p>Maximum anonymity via Tor network (slower speeds)</p>
//                   </TooltipContent>
//                 </Tooltip>

//               </div>
//             </TooltipProvider>
//           </div>
//         </div>
//       </header>

//       <main className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-50">
//         <div className="max-w-7xl mx-auto p-6 pt-12">
//           <h2 className="text-3xl font-bold text-center text-pink-900 mb-8">
//             Explore Your Desires 🔥
//           </h2>
//         </div>
//       </main>
//     </>
//   );
// }























'use client';

import React, { useState } from 'react';
import { Search, ChevronDown, Shield, ShieldCheck, Globe, AlertCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Toggle } from '@/components/ui/toggle';

export default function Header() {
  const [vpnEnabled, setVpnEnabled] = useState(false);
  const [torEnabled, setTorEnabled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const categories = [
    'All', 'Amateur', 'Anal', 'Big Tits', 'Blowjob', 'Creampie',
    'MILF', 'Teen', 'Lesbian', 'Asian', 'Ebony', 'BBW',
    'POV', 'Public', 'Hentai', 'VR', 'Fetish', 'Gangbang',
    'Threesome', 'Squirt', 'Interracial', 'Latina', 'Redhead'
  ];

  return (
    <>
      <header className="bg-pink-100/70 backdrop-blur-md border-b border-pink-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-4">

            {/* Logo - Fixed size */}
            <div className="flex-shrink-0 z-10">
              <img
                src="/images/llogo.png"
                alt="PORN-TUBE Lusty Vibes"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </div>

            {/* Center: Search + Categories */}
            <div className="flex-1 flex items-center justify-center gap-3">

              {/* Desktop Search */}
              <div className="relative hidden sm:block flex-1 max-w-xl">
                <Input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search videos..."
                  className="w-full pl-10 pr-12 py-6 text-base bg-white/90 border-pink-300 focus:border-pink-500"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
                <Button
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 rounded-lg bg-pink-500 hover:bg-pink-600"
                >
                  <Search className="w-5 h-5" />
                </Button>
              </div>

              {/* Mobile Search Trigger */}
              <Dialog open={mobileSearchOpen} onOpenChange={setMobileSearchOpen}>
                <DialogTrigger asChild>
                  <Button
                    size="icon"
                    variant="outline"
                    className="sm:hidden border-pink-200 hover:border-pink-400 bg-white/80"
                  >
                    <Search className="w-5 h-5" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md top-16 rounded-t-3xl sm:rounded-2xl">
                  <DialogHeader className="flex flex-row items-center justify-between">
                    <DialogTitle>Search Videos</DialogTitle>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setMobileSearchOpen(false)}
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </DialogHeader>
                  <div className="relative mt-4">
                    <Input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Type to search..."
                      autoFocus
                      className="w-full pl-12 pr-14 py-7 text-lg bg-white border-pink-300 focus:border-pink-500"
                    />
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-500" />
                    <Button
                      className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 bg-pink-500 hover:bg-pink-600"
                      size="icon"
                      onClick={() => setMobileSearchOpen(false)}
                    >
                      <Search className="w-5 h-5" />
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              {/* Categories Dropdown */}
              <DropdownMenu open={categoriesOpen} onOpenChange={setCategoriesOpen}>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="flex items-center gap-2 border-pink-200 hover:border-pink-400 bg-white/80 text-pink-900 font-medium"
                  >
                    <span className="hidden sm:inline">Categories</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} />
                  </Button>
                </DropdownMenuTrigger>

                {/* Bottom sheet on mobile, dropdown on desktop */}
                <DropdownMenuContent
                  align="start"
                  // side="bottom"
                  // sideOffset={8}
                  className="w-screen max-w-xs sm:w-64 max-h-96 overflow-y-auto bg-white/95 backdrop-blur-md border-pink-200 rounded-2xl z-50 sm:z-auto"
                >
                  <div className="flex flex-col py-2">
                    {categories.map((cat) => (
                      <DropdownMenuItem
                        key={cat}
                        className="justify-start ml-3 py-3 text-sm font-medium cursor-pointer hover:bg-pink-100 hover:text-pink-700"
                        onSelect={() => setCategoriesOpen(false)}
                      >
                        {cat}
                      </DropdownMenuItem>
                    ))}
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Right: VPN & Tor Toggles */}
            <TooltipProvider>
              <div className="flex items-center gap-3 z-10">

                {/* VPN */}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Toggle
                      pressed={vpnEnabled}
                      onPressedChange={setVpnEnabled}
                      size="sm"
                      className="data-[state=on]:bg-green-500/20 data-[state=on]:border-green-400"
                      aria-label="Toggle VPN"
                    >
                      {vpnEnabled ? (
                        <ShieldCheck className="w-5 h-5" />
                      ) : (
                        <Shield className="w-5 h-5" />
                      )}
                      <span className="ml-2 hidden sm:inline font-medium">
                        VPN {vpnEnabled ? 'ON' : 'OFF'}
                      </span>
                    </Toggle>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="bg-black/90 text-white text-xs">
                    <p>Encrypts your connection – hides IP from ISP</p>
                  </TooltipContent>
                </Tooltip>

                {/* Tor */}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="relative">
                      <Toggle
                        pressed={torEnabled}
                        onPressedChange={setTorEnabled}
                        size="sm"
                        className="data-[state=on]:bg-purple-500/20 data-[state=on]:border-purple-400 relative"
                        aria-label="Toggle Tor"
                      >
                        <Globe className="w-5 h-5" />
                        <span className="ml-2 hidden sm:inline font-medium">
                          Tor {torEnabled ? 'ON' : 'OFF'}
                        </span>
                        {torEnabled && (
                          <AlertCircle className="w-4 h-4 text-yellow-600 absolute -top-1 -right-1" />
                        )}
                      </Toggle>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="bg-black/90 text-white text-xs">
                    <p>Maximum anonymity via Tor network (slower speeds)</p>
                  </TooltipContent>
                </Tooltip>

              </div>
            </TooltipProvider>
          </div>
        </div>
      </header>

      <main className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-50">
        <div className="max-w-7xl mx-auto p-6 pt-12">
          <h2 className="text-3xl font-bold text-center text-pink-900 mb-8">
            Explore Your Desires 🔥
          </h2>
        </div>
      </main>
    </>
  );
}