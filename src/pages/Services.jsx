import React from 'react'


const SERVICES = [
'Academic Writing', 'Consulting', 'Business', 'IT', 'Nursing', 'Mathematics', 'Psychology', 'Research & Proposals', 'Universal Design for Learning', 'Law', 'Software Development', 'Essay Writing'
]


export default function Services(){
return (
<section className="py-12">
<div className="container">
<h2 className="text-2xl font-bold text-codevaraNavy mb-6">Our Services</h2>
<div className="services-grid">
{SERVICES.map((s) => (
<div key={s} className="card">
<h4 className="font-semibold">{s}</h4>
<p className="text-sm text-gray-600 mt-2">High-quality {s.toLowerCase()} delivered by experienced subject experts.</p>
<div className="mt-4">
<a href="/contact" className="btn-outline">Book Now</a>
</div>
</div>
))}
</div>
</div>
</section>
)
}