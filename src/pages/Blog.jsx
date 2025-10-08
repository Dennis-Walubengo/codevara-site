import React from 'react'


export default function Blog(){
return (
<section className="py-12">
<div className="container">
<h2 className="text-2xl font-bold text-codevaraNavy mb-6">Blog & News</h2>
<div className="grid gap-6">
<div className="card">
<h3 className="font-semibold">Welcome to CodeVara</h3>
<p className="text-sm text-gray-600 mt-2">Updates and tips on academic writing and research.</p>
</div>
<div className="card">
<h3 className="font-semibold">How to prepare a strong research proposal</h3>
<p className="text-sm text-gray-600 mt-2">A short guide to crafting a researchable question and methodology.</p>
</div>
</div>
</div>
</section>
)
}