// components/SEOHead.jsx
"use client";
import Head from "next/head";


export default function SEOHead({ title, description, url = "https://vaishalitourism.in", image = "/og-image.jpg" }) {
const schema = {
"@context": "https://schema.org",
"@type": "TouristDestination",
name: "Vaishali Tourism",
url,
image: `${url}${image}`,
description,
touristType: "Historical Sites, Buddhist Pilgrimage, Heritage Tourism",
geo: { "@type": "GeoCoordinates", latitude: "26.003", longitude: "85.429" },
address: {
"@type": "PostalAddress",
addressLocality: "Vaishali",
addressRegion: "Bihar",
addressCountry: "IN",
},
};


return (
<Head>
<title>{title}</title>
<meta name="description" content={description} />
<meta name="keywords" content="vaishali tourism, vaishali bihar tourism, places to visit in vaishali, vaishali tourist places" />


<link rel="canonical" href={url} />
<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
<meta property="og:type" content="website" />
<meta property="og:url" content={url} />
<meta property="og:image" content={`${url}${image}`} />
<meta name="twitter:card" content="summary_large_image" />


<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
</Head>
);
}