import React from 'react'
import { Link } from 'react-router-dom'


export default function Footer(){
return (
<footer className="footer bg-white border-t mt-8">
<div className="container flex flex-col md:flex-row justify-between items-center gap-4">
<div>
<div className="font-semibold">CodeVara</div>
<div className="text-xs">Shaping academic excellence — at home.</div>
</div>
<div className="flex gap-6">
<Link to="/about">About</Link>
<Link to="/services">Services</Link>
<Link to="/contact">Contact</Link>
</div>
<div className="text-xs">© {new Date().getFullYear()} CodeVara. All rights reserved.</div>
</div>
</footer>
)
}