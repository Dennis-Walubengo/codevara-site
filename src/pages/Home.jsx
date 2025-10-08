import React from 'react'
import { Link } from 'react-router-dom'


export default function Home(){
return (
<section className="py-12">
<div className="container grid gap-8 lg:grid-cols-2 items-center">
<div>
<h1 className="text-4xl font-bold mb-4 text-codevaraNavy">CodeVara — Academic Writing & Consulting</h1>
<p className="mb-6 text-gray-700">We help students and professionals achieve academic excellence through high-quality writing, research support, and expert consulting — all at the comfort of your home.</p>
<div className="flex gap-4">
<Link to="/services" className="btn-primary">Our Services</Link>
<Link to="/contact" className="btn-outline">Book a Consultation</Link>
</div>


<div className="mt-8 grid grid-cols-2 gap-4">
<div className="card">
<div className="text-sm text-gray-500">Subject Experts</div>
<div className="text-2xl font-semibold">50+</div>
</div>
<div className="card">
<div className="text-sm text-gray-500">Projects Done</div>
<div className="text-2xl font-semibold">50+</div>
</div>
<div className="card">
<div className="text-sm text-gray-500">Essays & Theses</div>
<div className="text-2xl font-semibold">300+</div>
</div>
<div className="card">
<div className="text-sm text-gray-500">Years</div>
<div className="text-2xl font-semibold">5+</div>
</div>
</div>
</div>


<div>
<div className="card">
<img src="/src/img/codevara_illustration3.jpg" alt="hero" className="w-96 h-60 object-contain" />
<div className="mt-4">
<h3 className="font-semibold">How we work</h3>
<ul className="list-disc list-inside text-gray-600 mt-2">
<li>Tell us your requirements</li>
<li>Choose a subject expert</li>
<li>Review drafts and finalize</li>
</ul>
</div>
</div>
</div>
</div>
</section>
)
}