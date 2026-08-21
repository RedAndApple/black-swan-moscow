import HomeExperience from "@/components/HomeExperience";
const structuredData={"@context":"https://schema.org","@type":["BarOrPub","Restaurant"],name:"THE BLACK SWAN Pub & Shop",url:"https://bspubshop.ru",telephone:"+7 495 133-14-52",address:{"@type":"PostalAddress",streetAddress:"ул. Солянка, 1/2 стр. 1, вход с ул. Забелина",addressLocality:"Москва",addressCountry:"RU"},servesCuisine:["European","Pub food"],priceRange:"₽₽"};
export default function Page(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}}/><HomeExperience/></>}
