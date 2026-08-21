"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BrandLogo from "./BrandLogo";

const BOOKING="/booking";
const spaces=[
 {eyebrow:"I / ОРАНЖЕРЕЯ",title:"Первый этаж",imageTitle:"Оранжерея",rooms:"Оранжерея · Дружба",image:"/official/room-1.jpg",text:"Центральный зал THE BLACK SWAN вручную расписан экзотическими растениями, которыми небезосновательно гордятся Королевские ботанические сады Кью. Орхидеи, папоротники, альпийские травы, пальмы и водяные лилии. Здесь же находится первый в истории этого города двухсторонний бар — одним боком на пешеходную Солянку, вторым в зал."},
 {eyebrow:"II / АРХИВ",title:"−1 этаж",imageTitle:"Зеркальная комната",rooms:"Библиотека · Кладовка · Зеркальная · Готический",image:"/official/room-5.jpg",text:"В безызвестных уголках провинциальной Англии, вересковой Шотландии и упрямой Ирландии для паба скупали неподъёмные дубовые столы, старинные фонари, портреты аристократов, епископальные лавки, книги, витые люстры и бесчисленные трофеи из лавок таксидермистов."},
 {eyebrow:"III / ТАЙНАЯ КОМНАТА",title:"Тайная комната",imageTitle:"Алхимия",rooms:"Общий · Кухня · Алхимия · Исповедальня · Колокольня",image:"/official/room-9.jpg",text:"За условным служебным выходом — анфилада соляных подвалов и чудаковатая готическая Нарния с органными трубами, витражами, колокольней и средневековым винным погребом. Почти двести метров сводчатого антикварно-алхимического приключения с пинтой пива в руке."}
];
const rooms=[
 {name:"Оранжерея",level:"1 ЭТАЖ",image:"/official/room-1.jpg",note:"БОТАНИЧЕСКИЙ БАР"},
 {name:"Дружба",level:"1 ЭТАЖ",image:"/official/room-2.jpg",note:"КАМИННЫЙ ЗАЛ"},
 {name:"Библиотека",level:"−1 ЭТАЖ",image:"/official/room-3.jpg",note:"АРХИВ"},
 {name:"Кладовка",level:"−1 ЭТАЖ",image:"/official/room-4.jpg",note:"КЛАДОВАЯ"},
 {name:"Зеркальная комната",level:"−1 ЭТАЖ",image:"/official/room-5.jpg",note:"ЗЕРКАЛЬНАЯ КОМНАТА"},
 {name:"Готический",level:"−1 ЭТАЖ",image:"/official/room-6.jpg",note:"ГОТИЧЕСКИЙ ЗАЛ"},
 {name:"Общий зал",level:"ТАЙНАЯ КОМНАТА",image:"/official/room-7.jpg",note:"ОБЩИЙ ЗАЛ"},
 {name:"Кухня",level:"ТАЙНАЯ КОМНАТА",image:"/official/room-8.jpg",note:"КУХНЯ"},
 {name:"Алхимия",level:"ТАЙНАЯ КОМНАТА",image:"/official/room-9.jpg",note:"ЗАЛ АЛХИМИИ"},
 {name:"Исповедальня",level:"ТАЙНАЯ КОМНАТА",image:"/official/room-10.jpg",note:"ИСПОВЕДАЛЬНЯ"},
 {name:"Колокольня",level:"ТАЙНАЯ КОМНАТА",image:"/official/room-11.jpg",note:"КОЛОКОЛЬНЯ"}
];
export default function HomeExperience(){
 const root=useRef<HTMLDivElement>(null); const hero=useRef<HTMLElement>(null); const video=useRef<HTMLVideoElement>(null); const [entered,setEntered]=useState(false); const [menuOpen,setMenuOpen]=useState(false);
 useEffect(()=>{gsap.registerPlugin(ScrollTrigger); if(!root.current)return; const ctx=gsap.context(()=>{gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(el=>gsap.fromTo(el,{y:80,opacity:0},{y:0,opacity:1,duration:1.15,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 82%"}})); gsap.to(".hero-canvas",{scale:1.24,opacity:.12,scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}}); ScrollTrigger.create({trigger:".hero",start:"top top",end:"bottom top",onLeave:()=>video.current?.pause(),onEnterBack:()=>{const player=video.current;if(!player)return;player.currentTime=0;void player.play().catch(()=>{})}}); gsap.fromTo(".descent-title",{letterSpacing:".5em",opacity:.15},{letterSpacing:".12em",opacity:1,scrollTrigger:{trigger:".descent",start:"top 75%",end:"center center",scrub:1}}); gsap.utils.toArray<HTMLElement>(".room-scene img").forEach(image=>gsap.fromTo(image,{scale:1.08,yPercent:-3},{scale:1,yPercent:3,scrollTrigger:{trigger:image.parentElement,start:"top bottom",end:"bottom top",scrub:1}}))},root); return()=>ctx.revert()},[]);
 return <div ref={root} className={entered?"site entered":"site"}>
  <a className="skip" href="#story">К содержанию</a>
  <header><Link className="brand-link" href="/" aria-label="Главная THE BLACK SWAN"><BrandLogo className="brand-logo--header" priority/></Link><nav><a href="#spaces">Пространства</a><Link href="/menu">Меню</Link><a href="#contact">Контакты</a></nav><button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Открыть меню">{menuOpen?"ЗАКРЫТЬ":"МЕНЮ"}</button><a className="book book-top" href={BOOKING}>ЗАБРОНИРОВАТЬ ↗</a></header>
  <Link className="mobile-book" href="/booking">ЗАБРОНИРОВАТЬ ↗</Link>
  {menuOpen&&<div className="mobile-menu"><a href="#spaces" onClick={()=>setMenuOpen(false)}>Пространства</a><Link href="/menu">Меню</Link><a href="#contact" onClick={()=>setMenuOpen(false)}>Контакты</a><a href={BOOKING}>Бронировать</a></div>}
  <section ref={hero} className="hero" aria-label="THE BLACK SWAN"><div className="hero-canvas"><video ref={video} autoPlay muted playsInline preload="auto" poster="/video/black-swan-poster.png" aria-hidden="true" onEnded={(event)=>event.currentTarget.pause()}><source src="/video/black-swan.mp4" type="video/mp4"/></video></div><div className="hero-vignette"/><div className="grain"/><div className="hero-title"><span>ПАБ</span><h1>THE BLACK SWAN</h1><p>МОСКВА · СОЛЯНКА 1/2</p></div><button className="enter" onClick={()=>{setEntered(true);document.querySelector("#descent")?.scrollIntoView({behavior:"smooth"})}}><span>ВОЙТИ</span><i>↓</i></button></section>
  <section id="descent" className="descent"><div className="floor-index"><span>УЛИЦА</span><i>↓</i><span>1 ЭТАЖ</span><i>↓</i><span>−1 ЭТАЖ</span><i>↓</i><span>ТАЙНАЯ КОМНАТА</span></div><h2 className="descent-title">СПУСТИТЕСЬ<br/>В THE BLACK SWAN</h2><div className="descent-line"/></section>
  <main id="story"><section className="manifesto"><p className="kicker">ВИКТОРИАНСКИЙ СОН<br/>В СЕРДЦЕ МОСКВЫ</p><h2 data-reveal>Три уровня.<br/><em>Один чёрный лебедь.</em></h2><p data-reveal>Антикварный павильон, блошиный рынок, музей, дворец и оранжерея — паб, собранный из странных находок провинциальной Англии, Шотландии и Ирландии.</p></section>
   <section id="spaces" className="spaces">{spaces.map((s,i)=><article className="space" key={s.title}><div className="space-image" data-reveal><Image src={s.image} alt={`Интерьер THE BLACK SWAN — ${s.title}`} fill sizes="(max-width: 800px) 100vw, 58vw"/><div className="space-image-label"><small>0{i+1} / 03</small><strong>{s.imageTitle}</strong></div></div><div className="space-copy" data-reveal><small>{s.eyebrow}</small><h2>{s.title}</h2><p>{s.text}</p><div className="rooms">{s.rooms}</div></div></article>)}</section>
   <section id="rooms" className="room-journey"><header><span>ОДИННАДЦАТЬ ЗАЛОВ</span><h2>За каждой дверью<br/><em>своя история.</em></h2></header>{rooms.map((room,i)=><article className="room-scene" key={room.name}><Image src={room.image} alt={`Зал «${room.name}» в Black Swan`} fill sizes="100vw"/><div className="room-shade"/><span className="room-count">{String(i+1).padStart(2,"0")} / {rooms.length}</span><div className="room-caption" data-reveal><small>{room.level} · {room.note}</small><h3>{room.name}</h3></div></article>)}</section>
   <section className="menu-preview"><div data-reveal><span className="kicker">КУХНЯ · ПИВО · КОКТЕЙЛИ</span><h2>Вечер,<br/><em>поданный в темноте.</em></h2></div><div data-reveal><p>Кухня для долгого вечера, пиво с правильной пеной, классические и тайные коктейли. Актуальные позиции и цены — в полном меню.</p><Link className="outline" href="/menu">ОТКРЫТЬ МЕНЮ <span>↗</span></Link></div></section>
   <section id="contact" className="contact"><div className="contact-photo"><Image src="/official/room-11.jpg" alt="Интерьер THE BLACK SWAN" fill sizes="100vw"/></div><div className="contact-card" data-reveal><small>НАЙТИ ВХОД</small><h2>Солянка,<br/>1/2 стр. 1</h2><p>Вход с улицы Забелина<br/>Москва</p><a href="tel:+74951331452">+7 495 133-14-52</a><a className="outline light" href="https://yandex.ru/maps/?text=Москва%2C%20Солянка%201%2F2%20стр.1" target="_blank">ПОСТРОИТЬ МАРШРУТ ↗</a></div></section>
   <section className="booking"><span>ОДИН СТОЛ.<br/>ТЫСЯЧА ИСТОРИЙ.</span><h2 data-reveal>Встретимся<br/><em>после заката.</em></h2><a className="book-big" href={BOOKING}>ЗАБРОНИРОВАТЬ <span>↗</span></a></section>
  </main><footer><div className="footer-mark"><BrandLogo className="brand-logo--footer"/></div><div><p>Москва, Солянка 1/2 стр. 1<br/>Вход с ул. Забелина</p><a href="tel:+74951331452">+7 495 133-14-52</a></div><div><Link href="/menu">Меню</Link><a href={BOOKING}>Бронирование</a><Link href="/privacy">Конфиденциальность</Link></div><small>© {new Date().getFullYear()} THE BLACK SWAN — ПАБ И ЛАВКА<br/>НОВЫЙ ЦИФРОВОЙ ОБРАЗ</small></footer>
 </div>
}
