"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import BrandLogo from "./BrandLogo";

type Item = { title: string; descr: string; price: string; unit?: string };
type Section = { group: string; category: string; items: Item[] };
const groups = ["Кухня", "Пиво", "Коктейли", "Крепкий алкоголь", "Вино", "Безалкогольные"];

export default function MenuExperience() {
  const [data, setData] = useState<Section[]>([]);
  const [active, setActive] = useState(groups[0]);
  const [query, setQuery] = useState("");
  useEffect(() => { fetch("/data/menu.json").then((response) => response.json()).then(setData); }, []);
  const visible = useMemo(() => data
    .filter((section) => section.group === active)
    .map((section) => ({ ...section, items: section.items.filter((item) => `${item.title} ${item.descr}`.toLowerCase().includes(query.toLowerCase())) }))
    .filter((section) => section.items.length), [data, active, query]);

  return <main className="menu-page">
    <header className="menu-header"><Link className="brand-link" href="/" aria-label="Главная THE BLACK SWAN"><BrandLogo className="brand-logo--header" dark priority/></Link><Link className="book" href="/booking">ЗАБРОНИРОВАТЬ ↗</Link></header>
    <section className="menu-intro"><span>ПОЛНОЕ МЕНЮ</span><h1>Меню</h1><p>Актуальное меню THE BLACK SWAN. Цены указаны в рублях.</p></section>
    <div className="menu-controls">
      <div className="tabs" role="tablist">{groups.map((group) => <button key={group} onClick={() => setActive(group)} className={active === group ? "active" : ""}>{group}</button>)}</div>
      <label className="search"><span>ПОИСК</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Название или ингредиент…" /></label>
    </div>
    <section className="menu-list">{visible.length ? visible.map((section, index) => <article key={section.category}>
      <div className="category-head"><span>{String(index + 1).padStart(2, "0")}</span><h2>{section.category}</h2></div>
      {section.items.map((item, itemIndex) => <div className="menu-item" key={`${item.title}-${itemIndex}`}><div><h3>{item.title}</h3>{item.descr && <p>{item.descr}</p>}</div><strong>{Number(item.price).toLocaleString("ru-RU")} ₽</strong></div>)}
    </article>) : <p className="empty">Ничего не найдено.</p>}</section>
    <footer className="menu-footer"><Link href="/" aria-label="Главная THE BLACK SWAN"><BrandLogo className="brand-logo--menu-footer" dark/></Link><p>Москва, Солянка 1/2 стр. 1 · <a href="tel:+74951331452">+7 495 133-14-52</a></p></footer>
  </main>;
}
