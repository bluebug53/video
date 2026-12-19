"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, BedDouble, Heart, MapPin, Maximize2, Menu, Search, ShieldCheck, SlidersHorizontal, X } from "lucide-react";

export type RentalListing = {
  slug: string;
  title: string;
  description: string;
  district: "Kadıköy" | "Maltepe";
  neighborhood: string;
  monthlyRent: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  homeType: "Daire" | "Rezidans";
  image: string;
  tags?: string[];
};

const money = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });

export default function RentalHome({ listings }: { listings: RentalListing[] }) {
  const [district, setDistrict] = useState("Tüm bölgeler");
  const [maxRent, setMaxRent] = useState("Tüm bütçeler");
  const [bedrooms, setBedrooms] = useState("Herhangi");
  const [saved, setSaved] = useState<string[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const visibleListings = useMemo(() => listings.filter((listing) => {
    const districtMatch = district === "Tüm bölgeler" || listing.district === district;
    const rentMatch = maxRent === "Tüm bütçeler" || listing.monthlyRent <= Number(maxRent);
    const bedroomMatch = bedrooms === "Herhangi" || listing.bedrooms >= Number(bedrooms);
    return districtMatch && rentMatch && bedroomMatch;
  }), [listings, district, maxRent, bedrooms]);

  function toggleSaved(slug: string) {
    setSaved((current) => current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]);
  }

  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <Link href="#top" className="brand" aria-label="Yuva ana sayfa">
            <span className="brand-mark" aria-hidden="true">y.</span>
            <span>yuva<span className="brand-period">.</span></span>
          </Link>
          <nav className="desktop-nav" aria-label="Ana menü">
            <a href="#homes">Kiralık evler</a>
            <a href="#neighborhoods">Semt rehberi</a>
            <a href="#about">Nasıl çalışır?</a>
          </nav>
          <a className="header-action" href="#homes">Evini kiraya ver <ArrowUpRight size={16} aria-hidden="true" /></a>
          <button className="mobile-menu" type="button" aria-label={mobileMenuOpen ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation" onClick={() => setMobileMenuOpen((open) => !open)}>{mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
        {mobileMenuOpen && <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobil menü">
          <a href="#homes" onClick={() => setMobileMenuOpen(false)}>Kiralık evler</a>
          <a href="#neighborhoods" onClick={() => setMobileMenuOpen(false)}>Semt rehberi</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>Nasıl çalışır?</a>
          <a href="#homes" onClick={() => setMobileMenuOpen(false)}>Evini kiraya ver <ArrowUpRight size={15} aria-hidden="true" /></a>
        </nav>}
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> İSTANBUL ANADOLU YAKASI</p>
          <h1>Yeni evin,<br /><em>iyi hissettirsin.</em></h1>
          <p className="hero-description">Kadıköy ve Maltepe&apos;de, sana gerçekten uyan kiralık evi bul. Semtini tanı, seçeneklerini keşfet, kendini evinde hisset.</p>
          <div className="hero-proof"><span className="proof-icon"><ShieldCheck size={17} /></span><span>Özenle seçilmiş evler, mahalle mahalle keşif.</span></div>
        </div>
        <div className="hero-visual">
          <Image src="/images/kadikoy-apartment.png" alt="Kadıköy'de güneş alan, balkona açılan modern bir daire" fill priority sizes="(max-width: 760px) 100vw, 52vw" className="hero-image" />
          <div className="image-note"><span className="note-kicker">İYİ YAŞAM, YAKINDA</span><span>Kadıköy&apos;ün ritmi,<br />evinin huzuru.</span></div>
          <div className="hero-location"><MapPin size={14} /> Moda, Kadıköy</div>
        </div>
      </section>

      <section className="search-wrap" aria-label="Ev arama">
        <form className="search-panel" onSubmit={(event) => { event.preventDefault(); document.getElementById("homes")?.scrollIntoView({ behavior: "smooth" }); }}>
          <label className="search-field">
            <span className="field-label">BÖLGE</span>
            <span className="select-wrap"><MapPin size={16} /><select value={district} onChange={(event) => setDistrict(event.target.value)} aria-label="Bölge seçin"><option>Tüm bölgeler</option><option>Kadıköy</option><option>Maltepe</option></select><ArrowDown size={14} /></span>
          </label>
          <span className="search-divider" aria-hidden="true" />
          <label className="search-field">
            <span className="field-label">AYLIK BÜTÇE</span>
            <span className="select-wrap"><span className="currency-symbol">₺</span><select value={maxRent} onChange={(event) => setMaxRent(event.target.value)} aria-label="En yüksek aylık kira"><option value="Tüm bütçeler">Tüm bütçeler</option><option value="35000">35.000 ₺&apos;ye kadar</option><option value="40000">40.000 ₺&apos;ye kadar</option><option value="50000">50.000 ₺&apos;ye kadar</option></select><ArrowDown size={14} /></span>
          </label>
          <span className="search-divider" aria-hidden="true" />
          <label className="search-field bedrooms-field">
            <span className="field-label">ODA SAYISI</span>
            <span className="select-wrap"><BedDouble size={16} /><select value={bedrooms} onChange={(event) => setBedrooms(event.target.value)} aria-label="En az oda sayısı"><option>Herhangi</option><option value="1">1+ oda</option><option value="2">2+ oda</option><option value="3">3+ oda</option></select><ArrowDown size={14} /></span>
          </label>
          <button className="search-button" type="submit"><Search size={17} /> Evleri keşfet</button>
        </form>
      </section>

      <section className="listings-section" id="homes">
        <div className="section-heading">
          <div><p className="eyebrow section-eyebrow">SANA GÖRE SEÇTİK</p><h2>İyi hissettiren <em>evler.</em></h2><p className="section-subtitle">İki semt, birbirinden güzel yaşamlar.</p></div>
          <a className="text-link" href="#neighborhoods">Semtleri keşfet <ArrowRight size={16} /></a>
        </div>
        <div className="listing-toolbar"><span>{visibleListings.length} ev bulundu</span><button className="sort-button" type="button" aria-label="Arama filtrelerini temizle" onClick={() => { setDistrict("Tüm bölgeler"); setMaxRent("Tüm bütçeler"); setBedrooms("Herhangi"); }}><SlidersHorizontal size={16} /> Filtreler <span className="filter-count">{[district !== "Tüm bölgeler", maxRent !== "Tüm bütçeler", bedrooms !== "Herhangi"].filter(Boolean).length || ""}</span></button></div>
        {visibleListings.length > 0 ? (
          <div className="listing-grid">
            {visibleListings.map((listing, index) => (
              <article className="listing-card" key={listing.slug}>
                <div className="card-image-wrap">
                  <Image src={listing.image} alt={`${listing.neighborhood}, ${listing.district} bölgesinde ${listing.title}`} fill sizes="(max-width: 760px) 92vw, (max-width: 1080px) 45vw, 30vw" className="card-image" />
                  <span className="listing-label">ÖRNEK İLAN</span>
                  <button type="button" className={`save-button ${saved.includes(listing.slug) ? "is-saved" : ""}`} onClick={() => toggleSaved(listing.slug)} aria-label={saved.includes(listing.slug) ? `${listing.title} kaydedilenlerden çıkar` : `${listing.title} ilanını kaydet`} aria-pressed={saved.includes(listing.slug)}><Heart size={18} fill={saved.includes(listing.slug) ? "currentColor" : "none"} /></button>
                </div>
                <div className="card-content">
                  <div className="card-location"><MapPin size={14} /> {listing.neighborhood}, {listing.district}</div>
                  <h3>{listing.title}</h3>
                  <div className="property-facts"><span><BedDouble size={15} /> {listing.bedrooms} oda</span><span><Maximize2 size={14} /> {listing.area} m²</span><span>{listing.homeType}</span></div>
                  <div className="card-bottom"><p><strong>{money.format(listing.monthlyRent)} ₺</strong><span> / ay</span></p><a href={`mailto:merhaba@yuva.example?subject=${encodeURIComponent(listing.title)}`} aria-label={`${listing.title} hakkında bilgi al`} className="card-arrow"><ArrowUpRight size={18} /></a></div>
                </div>
                {index === 0 && <span className="sr-only">Öne çıkan örnek ilan</span>}
              </article>
            ))}
          </div>
        ) : <div className="empty-state"><span className="empty-icon"><Search size={22} /></span><h3>Bu aramada ev bulamadık.</h3><p>Filtreleri değiştirip yeniden deneyebilirsin.</p><button type="button" onClick={() => { setDistrict("Tüm bölgeler"); setMaxRent("Tüm bütçeler"); setBedrooms("Herhangi"); }}>Filtreleri temizle</button></div>}
        <p className="demo-note">Bu sayfadaki ilanlar ve kira bedelleri tasarım örneğidir; gerçek ilan veya güncel fiyat bilgisi değildir.</p>
      </section>

      <section className="neighborhood-section" id="neighborhoods">
        <div className="neighborhood-copy"><p className="eyebrow section-eyebrow">MAHALLE MAHALLE İSTANBUL</p><h2>Bir semtten fazlası.<br /><em>Bir his meselesi.</em></h2><p>Kimi zaman vapura yetişmek, kimi zaman sahilde günü uzatmak… Kadıköy ve Maltepe&apos;nin kendine özgü yaşamını tanı, sana yakın olanı bul.</p><a className="neighborhood-link" href="#homes">Semtlerdeki evlere göz at <ArrowUpRight size={17} /></a></div>
        <div className="neighborhood-tiles">
          <a className="neighborhood-tile tile-kadikoy" href="#homes"><Image src="/images/istanbul-neighborhood.png" alt="Kadıköy'de ağaçlıklı apartman sokağı" fill sizes="(max-width: 760px) 90vw, 34vw" /><span className="tile-scrim" /><span className="tile-label"><small>CANLI, YARATICI, KIYIDA</small><strong>Kadıköy</strong><ArrowUpRight size={18} /></span></a>
          <a className="neighborhood-tile tile-maltepe" href="#homes"><Image src="/images/maltepe-apartment.png" alt="Maltepe'de deniz manzaralı aydınlık bir daire" fill sizes="(max-width: 760px) 90vw, 34vw" /><span className="tile-scrim" /><span className="tile-label"><small>SAKİN, FERAH, DENİZE YAKIN</small><strong>Maltepe</strong><ArrowUpRight size={18} /></span></a>
        </div>
      </section>

      <section className="about-strip" id="about"><span className="about-mark">y.</span><p>Ev aramak, kendine iyi gelecek <em>bir yaşam bulmak.</em></p><a href="#homes">Yuvanı bul <ArrowRight size={16} /></a></section>
      <footer className="site-footer"><Link href="#top" className="brand footer-brand"><span className="brand-mark" aria-hidden="true">y.</span><span>yuva<span className="brand-period">.</span></span></Link><span>Kadıköy & Maltepe için, sevgiyle.</span><span>© 2026 Yuva. Tasarım örneğidir.</span></footer>
    </main>
  );
}
