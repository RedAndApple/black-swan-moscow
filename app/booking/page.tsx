import Link from "next/link";
import BrandLogo from "../../components/BrandLogo";

export const metadata = { title: "Забронировать стол", description: "Бронирование стола в THE BLACK SWAN" };

export default function BookingPage() {
  const external = process.env.NEXT_PUBLIC_BOOKING_URL || "https://bspubshop.ru/#openReMarkedWidget";
  return <main className="booking-page">
    <header><Link className="brand-link" href="/" aria-label="Главная THE BLACK SWAN"><BrandLogo className="brand-logo--header" priority/></Link><span>МОСКВА · СОЛЯНКА</span></header>
    <section>
      <div className="booking-number">01 / БРОНИРОВАНИЕ</div>
      <h1>ВАШ<br/><em>СТОЛ.</em></h1>
      <div className="booking-details">
        <p>Выберите стол и время в официальной системе бронирования THE BLACK SWAN.</p>
        <dl><div><dt>АДРЕС</dt><dd>Москва, Солянка 1/2 стр. 1<br/>Вход с ул. Забелина</dd></div><div><dt>ТЕЛЕФОН</dt><dd><a href="tel:+74951331452">+7 495 133-14-52</a></dd></div></dl>
        <a className="booking-external" href={external}>ПЕРЕЙТИ К БРОНИРОВАНИЮ <span>↗</span></a>
        <small>Вы перейдёте в официальный виджет бронирования заведения.</small>
      </div>
    </section>
  </main>;
}
