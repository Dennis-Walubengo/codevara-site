import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu } from 'lucide-react'


export default function Navbar(){
return (
<header className="header bg-white border-b">
<div className="container flex items-center justify-between">
<Link to="/" className="flex items-center gap-3">
<img src="/src/img/codevaralogo2.jpg" alt="CodeVara logo" className="h-10 w-10 object-contain" />
<div>
<div className="font-bold text-lg">CodeVara</div>
<div className="text-xs text-gray-500">Academic Writing & Consulting</div>
</div>
</Link>


<nav className="hidden md:flex items-center gap-6">
<NavLink to="/" className={({isActive}) => isActive ? 'text-codevaraNavy font-semibold' : 'text-gray-700'}>Home</NavLink>
<NavLink to="/about" className={({isActive}) => isActive ? 'text-codevaraNavy font-semibold' : 'text-gray-700'}>About</NavLink>
<NavLink to="/services" className={({isActive}) => isActive ? 'text-codevaraNavy font-semibold' : 'text-gray-700'}>Services</NavLink>
<NavLink to="/portfolio" className={({isActive}) => isActive ? 'text-codevaraNavy font-semibold' : 'text-gray-700'}>Portfolio</NavLink>
<NavLink to="/blog" className={({isActive}) => isActive ? 'text-codevaraNavy font-semibold' : 'text-gray-700'}>Blog</NavLink>
<NavLink to="/contact" className={({isActive}) => isActive ? 'text-codevaraNavy font-semibold' : 'text-gray-700'}>Contact</NavLink>
</nav>


<div className="md:hidden">
<button aria-label="menu" className="p-2 rounded-md border"><Menu size={18}/></button>
</div>
</div>
</header>
)
}