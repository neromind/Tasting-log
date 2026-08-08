import React, { useState, useEffect, useMemo, useRef } from "react";
import { Plus, X, Wine, Beer, MapPin, Trash2, Filter, Download, Copy, Check, Info, Calendar, Globe2, Bookmark, Pencil, PoundSterling, Percent, Camera } from "lucide-react";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&family=Work+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap');
`;

const SEED = [
  { id: "s1", type: "beer", name: "Stiegl", origin: "Austria", rating: 5, notes: "", date: "", abv: "", price: "", wishlist: false },
  { id: "s2", type: "beer", name: "Estrella Galicia", origin: "Spain", rating: 4, notes: "", date: "", abv: "", price: "", wishlist: false },
  { id: "s3", type: "beer", name: "Birra Moretti", origin: "Italy", rating: 4, notes: "", date: "", abv: "", price: "", wishlist: false },
  { id: "s4", type: "beer", name: "Cruzcampo", origin: "Spain", rating: 4, notes: "", date: "", abv: "", price: "", wishlist: false },
  { id: "s5", type: "beer", name: "Peroni", origin: "Italy", rating: 3, notes: "", date: "", abv: "", price: "", wishlist: false },
  { id: "s6", type: "beer", name: "Kirin Ichiban", origin: "Japan", rating: 3, notes: "", date: "", abv: "", price: "", wishlist: false },
  { id: "s7", type: "beer", name: "Mahou", origin: "Spain", rating: 3, notes: "", date: "", abv: "", price: "", wishlist: false },
];

const REFERENCE_DB = [
  { match: ["stiegl"], brewery: "Stieglbrauerei zu Salzburg", origin: "Salzburg, Austria", established: "1492", info: "Austria's largest private brewery and one of the oldest in the world, still family-independent." },
  { match: ["estrella galicia"], brewery: "Hijos de Rivera", origin: "A Coruña, Spain", established: "1906", info: "Family-owned and independent across four generations; one of the largest independent brewers in Spain." },
  { match: ["birra moretti", "moretti"], brewery: "Birra Moretti (Heineken)", origin: "Udine, Italy (UK stock brewed under licence in the UK)", established: "1859", info: "Founded in Udine; owned by Heineken since 1996. The version sold in UK supermarkets is brewed domestically, not imported." },
  { match: ["cruzcampo"], brewery: "Heineken España", origin: "Seville, Spain", established: "1904", info: "Andalusia's iconic lager, now part of Heineken's Spanish operations but still brewed in Spain." },
  { match: ["peroni"], brewery: "Birra Peroni (Asahi)", origin: "Rome, Italy", established: "1846", info: "Nastro Azzurro is still brewed in Italy; the wider Peroni group was sold by AB InBev to Asahi in 2016." },
  { match: ["kirin ichiban", "ichiban"], brewery: "Kirin Brewery", origin: "Yokohama, Japan", established: "1885", info: "Brewed using a first-press-only method (ichiban-shibori), giving a softer, less bitter profile than most lagers." },
  { match: ["mahou"], brewery: "Mahou San Miguel", origin: "Madrid, Spain", established: "1890", info: "Madrid's classic lager; the same group also produces Madrí Excepcional and San Miguel for the UK market." },
  { match: ["madri"], brewery: "Mahou San Miguel / Molson Coors", origin: "Madrid, Spain (UK stock brewed under licence)", established: "2020 (brand)", info: "Marketed as an authentic Madrid lager, but UK supply is brewed domestically by Molson Coors under licence." },
  { match: ["estrella damm", "damm"], brewery: "Damm", origin: "Barcelona, Spain", established: "1876", info: "Still independent and family-owned — one of the few major Spanish brewers not owned by a global conglomerate." },
  { match: ["sagres"], brewery: "Central de Cervejas (Heineken)", origin: "Portugal", established: "1940", info: "Portugal's best-selling lager, light and delicately bitter." },
  { match: ["super bock"], brewery: "Super Bock Group", origin: "Porto, Portugal", established: "1927", info: "Portugal's other major lager, maltier and more rounded than Sagres." },
  { match: ["asahi"], brewery: "Asahi Breweries", origin: "Japan", established: "1889", info: "Known for its 'Karakuchi' dry style — crisper and less sweet than most lagers." },
  { match: ["singha"], brewery: "Boon Rawd Brewery", origin: "Thailand", established: "1933", info: "Thailand's first domestically brewed beer, genuinely Thai-brewed for UK import." },
  { match: ["tiger"], brewery: "Heineken Asia Pacific", origin: "Singapore", established: "1932", info: "Singapore's national beer, imported rather than UK-brewed." },
  { match: ["sapporo"], brewery: "Sapporo Breweries", origin: "Japan (UK stock brewed by Sapporo Europe, Netherlands)", established: "1876", info: "Japan's oldest beer brand — but note UK stock is Netherlands-brewed, not imported from Japan." },
  { match: ["san miguel"], brewery: "AB InBev UK", origin: "Philippines/Spain heritage (UK stock brewed in the UK)", established: "1890", info: "Despite Spanish branding, standard UK bottles/cans are brewed domestically by AB InBev." },
  { match: ["duvel"], brewery: "Duvel Moortgat", origin: "Breendonk, Belgium", established: "1871", info: "Independent, family-controlled Belgian brewer known for strong golden ales." },
  { match: ["chimay"], brewery: "Bières de Chimay (Scourmont Abbey)", origin: "Chimay, Belgium", established: "1862", info: "Genuine Trappist beer, brewed by monks under strict independent charter rules." },
  { match: ["weihenstephan"], brewery: "Bayerische Staatsbrauerei Weihenstephan", origin: "Freising, Germany", established: "1040", info: "The world's oldest continuously operating brewery, owned by the Bavarian state." },
  { match: ["paulaner"], brewery: "Paulaner Brauerei", origin: "Munich, Germany", established: "1634", info: "Originally founded by monks; now majority owned by the independent Schörghuber Group." },
  { match: ["erdinger"], brewery: "Erdinger Weissbräu", origin: "Erding, Germany", established: "1886", info: "The world's largest producer of wheat beer, still family-owned and independent." },
  { match: ["guinness"], brewery: "St. James's Gate (Diageo)", origin: "Dublin, Ireland", established: "1759", info: "Owned by Diageo, a spirits conglomerate rather than one of the 'big four' brewers." },
  { match: ["heineken"], brewery: "Heineken", origin: "Amsterdam, Netherlands", established: "1873", info: "One of the world's largest brewers; UK stock is still brewed in the Netherlands." },
  { match: ["amstel"], brewery: "Heineken", origin: "Amsterdam, Netherlands", established: "1870", info: "Owned by Heineken since 1968; UK stock remains Netherlands-brewed." },
  { match: ["warsteiner"], brewery: "Warsteiner Brauerei", origin: "Warstein, Germany", established: "1753", info: "Still family-owned by the Cramer family." },
  { match: ["bitburger"], brewery: "Bitburger Braugruppe", origin: "Bitburg, Germany", established: "1817", info: "Independent, family-owned German brewery." },
  { match: ["krombacher"], brewery: "Krombacher Brauerei", origin: "Kreuztal, Germany", established: "1803", info: "Germany's best-selling beer by volume, still family-owned." },
  { match: ["isbjorn", "isbjørn"], brewery: "Mack Ølbryggeri", origin: "Tromsø, Norway", established: "1877", info: "Brewed at the world's northernmost brewery; more hop aroma than most Nordic pilsners." },
  { match: ["hansa"], brewery: "Mack / Hansa Borg", origin: "Bergen, Norway", established: "1891", info: "Bergen's classic pilsner." },
  { match: ["ringnes"], brewery: "Ringnes (Carlsberg)", origin: "Oslo, Norway", established: "1876", info: "Norway's biggest-selling lager, owned by Carlsberg." },
  { match: ["aass"], brewery: "Aass Bryggeri", origin: "Drammen, Norway", established: "1834", info: "Norway's oldest brewery, still family-owned." },
  { match: ["chianti"], brewery: "Various producers (DOCG region)", origin: "Tuscany, Italy", established: "Chianti Classico DOCG since 1716", info: "Predominantly Sangiovese grape; one of Italy's most historic wine regions." },
  { match: ["sangiovese di romagna"], brewery: "Various producers", origin: "Emilia-Romagna, Italy", established: "—", info: "The everyday local wine of Bologna's home region — light, high acidity, classic ragù pairing." },
  { match: ["lambrusco"], brewery: "Various producers", origin: "Emilia-Romagna, Italy", established: "—", info: "Traditionally dry/secco in the region, despite sweeter versions dominating export markets." },
  { match: ["guinness"], brewery: "St. James's Gate (Diageo)", origin: "Dublin, Ireland", established: "1759", info: "Dry Irish stout — roasted, bitter, and a world away from the light crisp lagers you usually go for." },
  { match: ["chimay"], brewery: "Bières de Chimay (Scourmont Abbey)", origin: "Chimay, Belgium", established: "1862", info: "Dark, strong Trappist ale — dried fruit and spice notes, much heavier than your usual." },
  { match: ["brewdog punk ipa", "punk ipa"], brewery: "BrewDog", origin: "Ellon, Scotland", established: "2007", info: "Assertively hoppy Scottish craft IPA — citrus and pine forward, a big step up in bitterness from lager." },
  { match: ["schlenkerla", "rauchbier"], brewery: "Heller-Bräu Trum", origin: "Bamberg, Germany", established: "1405", info: "Smoked beer made with beechwood-smoked malt — tastes distinctly like bacon or campfire." },
  { match: ["cantillon"], brewery: "Brasserie Cantillon", origin: "Brussels, Belgium", established: "1900", info: "Traditional lambic brewer using spontaneous fermentation — sour, funky, tart, nothing like a lager." },
  { match: ["sierra nevada"], brewery: "Sierra Nevada Brewing Co.", origin: "Chico, California, USA", established: "1980", info: "Independent American craft pioneer; the Pale Ale is piney and citrusy, a benchmark hoppy beer." },
  { match: ["orval"], brewery: "Abbaye Notre-Dame d'Orval", origin: "Villers-devant-Orval, Belgium", established: "1931", info: "Dry-hopped Trappist ale with wild yeast — funky, dry, and complex, unlike anything in your usual rotation." },
  { match: ["rochefort"], brewery: "Abbaye Notre-Dame de Saint-Rémy", origin: "Rochefort, Belgium", established: "1595", info: "Belgian quadrupel — dark, strong, rich with dried fruit and caramel." },
  { match: ["fuller's london porter", "london porter"], brewery: "Fuller's (Asahi)", origin: "London, UK", established: "1845", info: "Classic English porter — dark, roasty, chocolate and coffee notes." },
  { match: ["berliner weisse"], brewery: "Various producers", origin: "Berlin, Germany", established: "16th century", info: "Sour wheat beer, traditionally served with a flavoured syrup to cut the tartness." },
];

const WISHLIST_SEED = [
  { name: "Estrella Damm", origin: "Barcelona, Spain" },
  { name: "Birrificio Angelo Poretti", origin: "Induno Olona, Italy" },
  { name: "Sagres", origin: "Portugal" },
  { name: "Super Bock", origin: "Porto, Portugal" },
  { name: "1664", origin: "France" },
  { name: "Singha", origin: "Thailand" },
  { name: "Tiger", origin: "Singapore" },
  { name: "Paulaner Münchner Helles", origin: "Munich, Germany" },
  { name: "Weihenstephaner Hefeweissbier", origin: "Freising, Germany" },
  { name: "Alhambra Especial", origin: "Granada, Spain" },
  { name: "Cruzcampo Gran Reserva", origin: "Seville, Spain" },
  { name: "Moretti L'Autentica", origin: "Italy" },
  { name: "Camden Hells", origin: "London, UK" },
  { name: "Timothy Taylor Landlord", origin: "Keighley, UK" },
  { name: "Adnams Ghost Ship", origin: "Southwold, UK" },
  { name: "Beavertown Neck Oil", origin: "London, UK" },
  { name: "Modelo Especial", origin: "Mexico" },
  { name: "Pacifico", origin: "Mexico" },
  { name: "Brahma", origin: "Brazil" },
  { name: "Quilmes", origin: "Argentina" },
  { name: "Windhoek Lager", origin: "Namibia" },
  { name: "Castle Lager", origin: "South Africa" },
  { name: "Aass Pilsner", origin: "Drammen, Norway" },
  { name: "Duvel", origin: "Breendonk, Belgium" },
  { name: "Pilsner Urquell", origin: "Plzeň, Czech Republic" },
].map((b, i) => ({
  id: `w${i}`, type: "beer", name: b.name, origin: b.origin,
  rating: 0, notes: "", date: new Date().toISOString().slice(0, 10),
  abv: "", price: "", wishlist: true,
}));

const OUTSIDE_TASTE_SEED = [
  { name: "Guinness Original", origin: "Dublin, Ireland" },
  { name: "Chimay Bleue", origin: "Chimay, Belgium" },
  { name: "BrewDog Punk IPA", origin: "Ellon, Scotland" },
  { name: "Schlenkerla Rauchbier Märzen", origin: "Bamberg, Germany" },
  { name: "Cantillon Gueuze", origin: "Brussels, Belgium" },
  { name: "Sierra Nevada Pale Ale", origin: "California, USA" },
  { name: "Orval", origin: "Villers-devant-Orval, Belgium" },
  { name: "Rochefort 10", origin: "Rochefort, Belgium" },
  { name: "Fuller's London Porter", origin: "London, UK" },
  { name: "Berliner Weisse", origin: "Berlin, Germany" },
].map((b, i) => ({
  id: `o${i}`, type: "beer", name: b.name, origin: b.origin,
  rating: 0, notes: "", date: new Date().toISOString().slice(0, 10),
  abv: "", price: "", wishlist: true,
}));

const FLAGS = {
  austria: "🇦🇹", spain: "🇪🇸", italy: "🇮🇹", japan: "🇯🇵", germany: "🇩🇪",
  portugal: "🇵🇹", thailand: "🇹🇭", singapore: "🇸🇬", netherlands: "🇳🇱",
  belgium: "🇧🇪", ireland: "🇮🇪", norway: "🇳🇴", france: "🇫🇷",
  uk: "🇬🇧", "united kingdom": "🇬🇧", china: "🇨🇳", mexico: "🇲🇽",
  brazil: "🇧🇷", argentina: "🇦🇷", namibia: "🇳🇦", "south africa": "🇿🇦",
  "czech republic": "🇨🇿", czechia: "🇨🇿", sweden: "🇸🇪", denmark: "🇩🇰",
};

function lookupInfo(name) {
  const n = name.toLowerCase();
  return REFERENCE_DB.find((r) => r.match.some((m) => n.includes(m))) || null;
}

function parseCountry(origin) {
  if (!origin) return "Unknown";
  const clean = origin.replace(/\([^)]*\)/g, "").trim();
  const parts = clean.split(",").map((p) => p.trim()).filter(Boolean);
  return parts.length ? parts[parts.length - 1] : "Unknown";
}

function flagFor(country) {
  return FLAGS[country.toLowerCase()] || "🏳️";
}

const RATING_INK = { 5: "#C9962F", 4: "#8FA687", 3: "#9CA3A0", 2: "#8A6A56", 1: "#7A1F2B" };

function Stamp({ rating, size = 58 }) {
  const color = RATING_INK[rating] || "#9CA3A0";
  return (
    <div className="stamp" style={{ width: size, height: size, borderColor: color, color, transform: `rotate(${(rating * 137) % 17 - 8}deg)` }}>
      <span className="stampNum">{rating}</span>
      <span className="stampDot">★</span>
    </div>
  );
}

function WishStamp({ size = 58 }) {
  return (
    <div className="stamp wishStamp" style={{ width: size, height: size }}>
      <Bookmark size={16} />
      <span className="stampDot" style={{ fontSize: 7, marginTop: 2 }}>TO TRY</span>
    </div>
  );
}

function RatingPicker({ value, onChange, type }) {
  return (
    <div className="ratingPicker">
      {[1, 2, 3, 4, 5].map((n) => (
        <button type="button" key={n} onClick={() => onChange(n)} className="pickerCap"
          style={{ borderColor: value >= n ? RATING_INK[value] : "#3B4247", background: value >= n ? RATING_INK[value] : "transparent" }}
          aria-label={`Rate ${n}`}>
          {type === "wine" ? "◆" : "●"}
        </button>
      ))}
    </div>
  );
}

function compressImage(file, maxWidth = 480, quality = 0.6) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Could not load image"));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function EntryForm({ initial, onSave, onCancel }) {
  const [type, setType] = useState(initial?.type || "beer");
  const [name, setName] = useState(initial?.name || "");
  const [origin, setOrigin] = useState(initial?.origin || "");
  const [rating, setRating] = useState(initial?.rating || 0);
  const [notes, setNotes] = useState(initial?.notes || "");
  const [abv, setAbv] = useState(initial?.abv || "");
  const [price, setPrice] = useState(initial?.price || "");
  const [wishlist, setWishlist] = useState(initial?.wishlist || false);
  const [photo, setPhoto] = useState(initial?.photo || "");
  const [photoBusy, setPhotoBusy] = useState(false);
  const nameRef = useRef(null);
  useEffect(() => { nameRef.current?.focus(); }, []);

  const handlePhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoBusy(true);
    try {
      const dataUrl = await compressImage(file);
      setPhoto(dataUrl);
    } catch (err) {
      // ignore — user can just skip the photo
    } finally {
      setPhotoBusy(false);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (!wishlist && !rating) return;
    onSave({
      id: initial?.id || `e${Date.now()}`,
      type, name: name.trim(), origin: origin.trim(),
      rating: wishlist ? 0 : rating,
      notes: notes.trim(), abv: abv.trim(), price: price.trim(),
      wishlist, photo,
      date: initial?.date || new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <div className="modalBack" onClick={onCancel}>
      <form className="modalCard" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <div className="modalHead">
          <span className="eyebrow">{initial?.id ? "Edit entry" : "New entry"}</span>
          <button type="button" className="iconBtn" onClick={onCancel}><X size={18} /></button>
        </div>
        <div className="typeToggle">
          <button type="button" className={type === "beer" ? "toggleOn" : ""} onClick={() => setType("beer")}><Beer size={16} /> Beer</button>
          <button type="button" className={type === "wine" ? "toggleOn" : ""} onClick={() => setType("wine")}><Wine size={16} /> Wine</button>
        </div>

        <label className="wishRow">
          <input type="checkbox" checked={wishlist} onChange={(e) => setWishlist(e.target.checked)} />
          <span>Haven't tried yet — add to wishlist</span>
        </label>

        <div className="photoField">
          {photo ? (
            <div className="photoPreviewWrap">
              <img src={photo} alt="" className="photoPreview" />
              <button type="button" className="photoRemove" onClick={() => setPhoto("")}><X size={14} /></button>
            </div>
          ) : (
            <label className="photoUpload">
              <Camera size={18} />
              <span>{photoBusy ? "Processing photo..." : "Add a photo (label, bottle, receipt)"}</span>
              <input type="file" accept="image/*" capture="environment" onChange={handlePhoto} hidden />
            </label>
          )}
        </div>

        <label className="field">
          <span>Name</span>
          <input ref={nameRef} value={name} onChange={(e) => setName(e.target.value)} placeholder={type === "beer" ? "e.g. Estrella Damm" : "e.g. Chianti Classico"} required />
        </label>

        <label className="field">
          <span>Origin</span>
          <input value={origin} onChange={(e) => setOrigin(e.target.value)} placeholder="Country or region brewed/produced" />
        </label>

        <div className="fieldRow">
          <label className="field">
            <span><Percent size={10} style={{ display: "inline", marginRight: 3 }} />ABV</span>
            <input value={abv} onChange={(e) => setAbv(e.target.value)} placeholder="e.g. 4.6%" />
          </label>
          <label className="field">
            <span><PoundSterling size={10} style={{ display: "inline", marginRight: 3 }} />Price</span>
            <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g. £2.90" />
          </label>
        </div>

        {!wishlist && (
          <div className="field">
            <span>Rating</span>
            <RatingPicker value={rating} onChange={setRating} type={type} />
          </div>
        )}

        <label className="field">
          <span>Tasting notes</span>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Crisp, delicate, hoppy finish..." rows={3} />
        </label>

        <div className="modalActions">
          <button type="button" className="ghostBtn" onClick={onCancel}>Cancel</button>
          <button type="submit" className="primaryBtn" disabled={!name.trim() || (!wishlist && !rating)}>Save entry</button>
        </div>
      </form>
    </div>
  );
}

function useWikiInfo(name, hasLocal) {
  const [state, setState] = useState({ status: hasLocal ? "skip" : "idle", data: null });

  useEffect(() => {
    if (hasLocal) { setState({ status: "skip", data: null }); return; }
    let cancelled = false;
    setState({ status: "loading", data: null });

    const tryFetch = async (query) => {
      const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error("not found");
      const json = await res.json();
      if (json.type === "disambiguation") throw new Error("ambiguous");
      return json;
    };

    (async () => {
      try {
        let data;
        try {
          data = await tryFetch(name);
        } catch (e) {
          data = await tryFetch(`${name} beer`);
        }
        if (!cancelled) setState({ status: "done", data });
      } catch (e) {
        if (!cancelled) setState({ status: "error", data: null });
      }
    })();

    return () => { cancelled = true; };
  }, [name, hasLocal]);

  return state;
}

function DetailModal({ entry, onClose, onEdit, onMarkTried }) {
  const info = lookupInfo(entry.name);
  const wiki = useWikiInfo(entry.name, !!info);
  return (
    <div className="modalBack" onClick={onClose}>
      <div className="modalCard" onClick={(e) => e.stopPropagation()}>
        <div className="modalHead">
          <span className="eyebrow">{entry.wishlist ? "Wishlist entry" : "Entry detail"}</span>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button className="iconBtn" onClick={onEdit} aria-label="Edit"><Pencil size={16} /></button>
            <button className="iconBtn" onClick={onClose}><X size={18} /></button>
          </div>
        </div>
        <div className="detailTop">
          <div>
            <h2 className="detailName">{entry.name}</h2>
            {entry.origin && <div className="origin"><MapPin size={12} /> {entry.origin}</div>}
          </div>
          {entry.wishlist ? <WishStamp size={54} /> : <Stamp rating={entry.rating} size={54} />}
        </div>

        {entry.photo && <img src={entry.photo} alt="" className="detailPhoto" />}

        <div className="metaRow">
          {entry.abv && <span className="metaTag">{entry.abv} ABV</span>}
          {entry.price && <span className="metaTag">{entry.price}</span>}
        </div>

        {entry.notes && <p className="notes" style={{ marginTop: 14 }}>{entry.notes}</p>}
        {entry.date && (
          <div className="origin" style={{ marginTop: 6 }}>
            <Calendar size={12} /> logged {entry.date}
          </div>
        )}

        {entry.wishlist && (
          <button className="primaryBtn" style={{ marginTop: 14, width: "100%", justifyContent: "center" }} onClick={onMarkTried}>
            Mark as tried — rate it
          </button>
        )}

        <div className="infoBox">
          <div className="infoBoxHead"><Info size={13} /> Background</div>
          {info ? (
            <>
              <div className="infoRow"><span>Brewery / producer</span><span>{info.brewery}</span></div>
              <div className="infoRow"><span>Where it's from</span><span>{info.origin}</span></div>
              <div className="infoRow"><span>Established</span><span>{info.established}</span></div>
              <p className="infoNote">{info.info}</p>
            </>
          ) : wiki.status === "loading" ? (
            <p className="infoNote">Looking it up...</p>
          ) : wiki.status === "done" && wiki.data ? (
            <>
              <p className="infoNote" style={{ marginTop: 0 }}>{wiki.data.extract}</p>
              {wiki.data.content_urls?.desktop?.page && (
                <a className="wikiLink" href={wiki.data.content_urls.desktop.page} target="_blank" rel="noopener noreferrer">
                  Read more on Wikipedia →
                </a>
              )}
              <p className="infoNote" style={{ marginTop: 8, opacity: 0.7 }}>
                Pulled automatically from Wikipedia — may not be specific to the exact product (e.g. brand vs. brewery).
              </p>
            </>
          ) : (
            <p className="infoNote">
              Couldn't find anything for this one automatically. Ask Claude in chat about it and the details can be added here permanently.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function ExportModal({ entries, onClose }) {
  const [format, setFormat] = useState("json");
  const [copied, setCopied] = useState(false);
  const jsonStr = useMemo(() => JSON.stringify(entries, null, 2), [entries]);
  const csvStr = useMemo(() => {
    const header = "type,name,origin,rating,abv,price,wishlist,notes,date";
    const rows = entries.map((e) =>
      [e.type, e.name, e.origin, e.rating, e.abv, e.price, e.wishlist, (e.notes || "").replace(/"/g, '""'), e.date]
        .map((v) => `"${(v ?? "").toString().replace(/"/g, '""')}"`).join(",")
    );
    return [header, ...rows].join("\n");
  }, [entries]);
  const content = format === "json" ? jsonStr : csvStr;

  const copy = async () => {
    try { await navigator.clipboard.writeText(content); setCopied(true); setTimeout(() => setCopied(false), 1500); }
    catch (e) { setCopied(false); }
  };
  const download = () => {
    try {
      const blob = new Blob([content], { type: format === "json" ? "application/json" : "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `tasting-log.${format}`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (e) {}
  };

  return (
    <div className="modalBack" onClick={onClose}>
      <div className="modalCard" onClick={(e) => e.stopPropagation()}>
        <div className="modalHead">
          <span className="eyebrow">Export log</span>
          <button className="iconBtn" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="typeToggle">
          <button className={format === "json" ? "toggleOn" : ""} onClick={() => setFormat("json")}>JSON</button>
          <button className={format === "csv" ? "toggleOn" : ""} onClick={() => setFormat("csv")}>CSV</button>
        </div>
        <textarea className="exportArea" readOnly value={content} rows={10} onFocus={(e) => e.target.select()} />
        <div className="modalActions">
          <button type="button" className="ghostBtn" onClick={copy}>{copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copied" : "Copy"}</button>
          <button type="button" className="primaryBtn" onClick={download}><Download size={14} /> Download .{format}</button>
        </div>
        <p className="infoNote" style={{ marginTop: 10 }}>If the download button doesn't do anything (some browsers block it in this view), use Copy and paste into a notes app or spreadsheet.</p>
      </div>
    </div>
  );
}

function AtlasView({ entries }) {
  const groups = useMemo(() => {
    const rated = entries.filter((e) => !e.wishlist);
    const map = {};
    rated.forEach((e) => {
      const c = parseCountry(e.origin);
      if (!map[c]) map[c] = [];
      map[c].push(e);
    });
    return Object.entries(map)
      .map(([country, list]) => ({
        country, list,
        avg: list.reduce((s, e) => s + e.rating, 0) / list.length,
      }))
      .sort((a, b) => b.list.length - a.list.length || b.avg - a.avg);
  }, [entries]);

  if (!groups.length) {
    return <div className="empty"><p>No rated entries yet.</p><p className="emptySub">Log a few beers or wines to see your atlas fill in.</p></div>;
  }

  const maxCount = Math.max(...groups.map((g) => g.list.length));

  return (
    <div className="atlas">
      {groups.map((g) => (
        <div key={g.country} className="atlasRow">
          <div className="atlasLabel">
            <span className="atlasFlag">{flagFor(g.country)}</span>
            <span>{g.country}</span>
          </div>
          <div className="atlasBarTrack">
            <div className="atlasBar" style={{ width: `${(g.list.length / maxCount) * 100}%` }} />
          </div>
          <div className="atlasStats">
            <span>{g.list.length}</span>
            <span className="atlasAvg">avg {g.avg.toFixed(1)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function TastingLog() {
  const [entries, setEntries] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [view, setView] = useState("beer"); // beer | wine | wishlist | atlas
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [showExport, setShowExport] = useState(false);
  const [detailEntry, setDetailEntry] = useState(null);
  const [sortBy, setSortBy] = useState("rating");
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      let current = [];
      try {
        const res = await window.storage.get("entries", false);
        current = res && res.value ? JSON.parse(res.value) : SEED;
      } catch (e) {
        current = SEED;
      }

      let seedFlagSet = false;
      try {
        const flag = await window.storage.get("wishlist_seed_v1", false);
        seedFlagSet = !!(flag && flag.value);
      } catch (e) {
        seedFlagSet = false;
      }

      let outsideFlagSet = false;
      try {
        const flag2 = await window.storage.get("outside_seed_v1", false);
        outsideFlagSet = !!(flag2 && flag2.value);
      } catch (e) {
        outsideFlagSet = false;
      }

      let next = current;
      if (!seedFlagSet) {
        const existingNames = new Set(next.map((e) => e.name.toLowerCase()));
        const toAdd = WISHLIST_SEED.filter((w) => !existingNames.has(w.name.toLowerCase()));
        next = [...next, ...toAdd];
        try {
          await window.storage.set("wishlist_seed_v1", "true", false);
        } catch (e) {}
      }
      if (!outsideFlagSet) {
        const existingNames2 = new Set(next.map((e) => e.name.toLowerCase()));
        const toAdd2 = OUTSIDE_TASTE_SEED.filter((w) => !existingNames2.has(w.name.toLowerCase()));
        next = [...next, ...toAdd2];
        try {
          await window.storage.set("outside_seed_v1", "true", false);
        } catch (e) {}
      }

      setEntries(next);
      try {
        await window.storage.set("entries", JSON.stringify(next), false);
      } catch (e) {}
      setLoaded(true);
    })();
  }, []);

  const persist = async (next) => {
    setEntries(next);
    try {
      const res = await window.storage.set("entries", JSON.stringify(next), false);
      setError(res ? "" : "Couldn't save — your changes may not persist.");
    } catch (e) { setError("Couldn't save — your changes may not persist."); }
  };

  const saveEntry = (entry) => {
    const exists = entries.some((x) => x.id === entry.id);
    persist(exists ? entries.map((x) => (x.id === entry.id ? entry : x)) : [entry, ...entries]);
    setShowForm(false); setEditing(null);
    setDetailEntry((d) => (d && d.id === entry.id ? entry : d));
  };
  const removeEntry = (id) => { persist(entries.filter((e) => e.id !== id)); setDetailEntry(null); };

  const filtered = useMemo(() => {
    if (view === "wishlist") {
      let list = entries.filter((e) => e.wishlist);
      if (sortBy === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
      return list;
    }
    let list = entries.filter((e) => e.type === view && !e.wishlist);
    if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "recent") list = [...list].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    return list;
  }, [entries, view, sortBy]);

  const avg = useMemo(() => {
    if (view === "wishlist" || view === "atlas") return null;
    const list = entries.filter((e) => e.type === view && !e.wishlist);
    if (!list.length) return null;
    return (list.reduce((s, e) => s + e.rating, 0) / list.length).toFixed(1);
  }, [entries, view]);

  return (
    <div className="app">
      <style>{FONTS}</style>
      <style>{CSS}</style>

      <header className="header">
        <div className="headerTop">
          <h1>Tasting Log</h1>
          <span className="headerSub">a running record of what's actually good</span>
        </div>
        <div className="statLine">
          {view !== "wishlist" && view !== "atlas" && <span>{filtered.length} logged</span>}
          {view === "wishlist" && <span>{filtered.length} on the list</span>}
          {view === "atlas" && <span>by origin</span>}
          {avg && <span className="avgPill">avg {avg}</span>}
          <button className="exportBtn" onClick={() => setShowExport(true)}><Download size={12} /> Export</button>
        </div>
      </header>

      <div className="tabRow">
        <button className={`tabBtn ${view === "beer" ? "tabActive" : ""}`} onClick={() => setView("beer")}><Beer size={16} /> Beer</button>
        <button className={`tabBtn ${view === "wine" ? "tabActive" : ""}`} onClick={() => setView("wine")}><Wine size={16} /> Wine</button>
        <button className={`tabBtn ${view === "wishlist" ? "tabActive" : ""}`} onClick={() => setView("wishlist")}><Bookmark size={15} /> Wishlist</button>
        <button className={`tabBtn ${view === "atlas" ? "tabActive" : ""}`} onClick={() => setView("atlas")}><Globe2 size={15} /> Atlas</button>
      </div>

      {(view === "beer" || view === "wine" || (view === "wishlist")) && (
        <div className="sortRow">
          <Filter size={13} />
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            {view !== "wishlist" && <option value="rating">Top rated</option>}
            <option value="recent">Most recent</option>
            <option value="name">A–Z</option>
          </select>
        </div>
      )}

      {error && <div className="errorBanner">{error}</div>}

      {view === "atlas" ? (
        <AtlasView entries={entries} />
      ) : (
        <>
          {loaded && filtered.length === 0 && (
            <div className="empty">
              <p>{view === "wishlist" ? "Nothing on your wishlist yet." : "Nothing logged yet."}</p>
              <p className="emptySub">
                {view === "wishlist" ? "Add something you want to try next." : `Add the first ${view} you want to remember — a rating and a note is all it takes.`}
              </p>
            </div>
          )}
          <div className="grid">
            {filtered.map((e) => (
              <div key={e.id} className="card" onClick={() => setDetailEntry(e)}>
                <button className="deleteBtn" onClick={(ev) => { ev.stopPropagation(); removeEntry(e.id); }} aria-label="Delete"><Trash2 size={14} /></button>
                <div className="cardTop">
                  <div>
                    <h3>{e.name}</h3>
                    {e.origin && <div className="origin"><MapPin size={12} /> {e.origin}</div>}
                  </div>
                  <div className="cardBadges">
                    {e.photo && <img src={e.photo} alt="" className="cardThumb" />}
                    {e.wishlist ? <WishStamp /> : <Stamp rating={e.rating} />}
                  </div>
                </div>
                {(e.abv || e.price) && (
                  <div className="metaRow">
                    {e.abv && <span className="metaTag">{e.abv}</span>}
                    {e.price && <span className="metaTag">{e.price}</span>}
                  </div>
                )}
                {e.notes && <p className="notes">{e.notes}</p>}
                <div className="cardFoot">
                  {e.date && <span className="dateTag">{e.date}</span>}
                  {lookupInfo(e.name) && <span className="infoTag"><Info size={10} /> details</span>}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <button className="fab" onClick={() => { setEditing(null); setShowForm(true); }} aria-label="Add entry"><Plus size={22} /></button>

      {showForm && (
        <EntryForm
          initial={editing || { type: view === "wine" ? "wine" : "beer", wishlist: view === "wishlist" }}
          onSave={saveEntry}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      )}
      {detailEntry && (
        <DetailModal
          entry={detailEntry}
          onClose={() => setDetailEntry(null)}
          onEdit={() => { setEditing(detailEntry); setShowForm(true); }}
          onMarkTried={() => { setEditing({ ...detailEntry, wishlist: false, rating: 0 }); setShowForm(true); setDetailEntry(null); }}
        />
      )}
      {showExport && <ExportModal entries={entries} onClose={() => setShowExport(false)} />}
    </div>
  );
}

const CSS = `
:root {
  --bg: #14181B; --surface: #1C2226; --surface-2: #232A2E; --paper: #EDE3C8;
  --amber: #C9962F; --wine: #7A1F2B; --green: #3B6B54; --text: #EDE6D8;
  --text-muted: #9CA3A0; --border: #2E353A;
}
* { box-sizing: border-box; }
.app {
  min-height: 100vh; background: var(--bg);
  background-image: radial-gradient(circle at 15% 0%, rgba(59,107,84,0.12), transparent 45%),
                     radial-gradient(circle at 90% 10%, rgba(201,150,47,0.08), transparent 40%);
  color: var(--text); font-family: 'Work Sans', sans-serif; padding: 28px 18px 100px;
  max-width: 640px; margin: 0 auto;
}
.header { margin-bottom: 22px; }
.headerTop { display: flex; flex-direction: column; gap: 2px; }
.headerTop h1 { font-family: 'Fraunces', serif; font-weight: 700; font-size: 34px; letter-spacing: -0.01em; margin: 0; }
.headerSub { font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; color: var(--text-muted); font-size: 14px; }
.statLine { margin-top: 12px; display: flex; align-items: center; gap: 10px; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--text-muted); }
.avgPill { background: var(--surface-2); border: 1px solid var(--border); padding: 3px 9px; border-radius: 20px; color: var(--amber); }
.exportBtn { margin-left: auto; display: flex; align-items: center; gap: 5px; background: transparent; border: 1px solid var(--border); color: var(--text-muted); padding: 5px 10px; border-radius: 20px; cursor: pointer; font-family: 'JetBrains Mono', monospace; font-size: 11px; }
.exportBtn:hover { border-color: var(--amber); color: var(--text); }
.tabRow { display: flex; align-items: center; gap: 8px; overflow-x: auto; padding-bottom: 12px; margin-bottom: 6px; }
.tabBtn { display: flex; align-items: center; gap: 6px; background: transparent; border: 1px solid var(--border); color: var(--text-muted); font-family: 'Work Sans', sans-serif; font-weight: 600; font-size: 13px; padding: 8px 14px; border-radius: 20px; cursor: pointer; transition: all 0.15s ease; white-space: nowrap; flex-shrink: 0; }
.tabActive { background: var(--surface-2); color: var(--text); border-color: var(--amber); }
.sortRow { display: flex; align-items: center; gap: 5px; color: var(--text-muted); border-bottom: 1px solid var(--border); padding-bottom: 12px; margin-bottom: 18px; }
.sortRow select { background: transparent; color: var(--text-muted); border: none; font-family: 'JetBrains Mono', monospace; font-size: 12px; cursor: pointer; margin-left: auto; }
.sortRow select:focus { outline: 2px solid var(--amber); }
.errorBanner { background: rgba(122,31,43,0.2); border: 1px solid var(--wine); color: #E8B4B9; font-size: 12px; padding: 8px 12px; border-radius: 8px; margin-bottom: 14px; font-family: 'JetBrains Mono', monospace; }
.empty { text-align: center; padding: 40px 20px; color: var(--text-muted); }
.empty p { margin: 4px 0; }
.emptySub { font-size: 13px; }
.grid { display: grid; gap: 12px; }
.card { position: relative; background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 16px 16px 14px; cursor: pointer; transition: border-color 0.15s ease; }
.card:hover { border-color: var(--amber); }
.cardTop { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
.card h3 { font-family: 'Fraunces', serif; font-weight: 600; font-size: 19px; margin: 0 0 4px; }
.origin { display: flex; align-items: center; gap: 4px; color: var(--text-muted); font-size: 12px; font-family: 'JetBrains Mono', monospace; }
.notes { margin: 10px 0 4px; font-size: 13.5px; line-height: 1.5; color: #C9C2B0; }
.cardFoot { display: flex; align-items: center; gap: 10px; margin-top: 6px; }
.dateTag { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: var(--text-muted); opacity: 0.7; }
.infoTag { display: flex; align-items: center; gap: 3px; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: var(--green); background: rgba(59,107,84,0.15); padding: 2px 7px; border-radius: 10px; }
.metaRow { display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
.metaTag { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; color: var(--amber); background: rgba(201,150,47,0.12); border: 1px solid rgba(201,150,47,0.3); padding: 2px 8px; border-radius: 10px; }
.deleteBtn { position: absolute; top: 10px; right: 10px; background: transparent; border: none; color: var(--text-muted); opacity: 0; cursor: pointer; transition: opacity 0.15s ease; padding: 4px; }
.card:hover .deleteBtn, .card:focus-within .deleteBtn { opacity: 0.6; }
.deleteBtn:hover { opacity: 1 !important; color: var(--wine); }
.stamp { flex-shrink: 0; border: 2px dashed; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; line-height: 1; opacity: 0.92; }
.stampNum { font-size: 20px; font-weight: 700; }
.stampDot { font-size: 8px; margin-top: 1px; }
.wishStamp { border-color: var(--green); color: var(--green); transform: rotate(-6deg); }
.fab { position: fixed; bottom: 26px; right: 50%; transform: translateX(320px); background: var(--amber); color: #1A1503; border: none; width: 52px; height: 52px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 6px 20px rgba(201,150,47,0.35); }
@media (max-width: 680px) { .fab { right: 22px; transform: none; } }
.modalBack { position: fixed; inset: 0; background: rgba(10,12,13,0.7); display: flex; align-items: flex-end; justify-content: center; z-index: 50; backdrop-filter: blur(2px); }
.modalCard { background: var(--surface); border: 1px solid var(--border); border-radius: 18px 18px 0 0; width: 100%; max-width: 480px; padding: 20px 20px 26px; max-height: 88vh; overflow-y: auto; }
@media (min-width: 520px) { .modalBack { align-items: center; } .modalCard { border-radius: 18px; } }
.modalHead { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
.eyebrow { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--amber); }
.iconBtn { background: transparent; border: none; color: var(--text-muted); cursor: pointer; }
.typeToggle { display: flex; gap: 8px; margin-bottom: 14px; }
.typeToggle button { flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px; padding: 10px; background: var(--surface-2); border: 1px solid var(--border); border-radius: 10px; color: var(--text-muted); font-weight: 600; font-size: 13px; cursor: pointer; }
.toggleOn { border-color: var(--amber) !important; color: var(--text) !important; }
.wishRow { display: flex; align-items: center; gap: 8px; margin-bottom: 16px; font-size: 12.5px; color: var(--text-muted); font-family: 'JetBrains Mono', monospace; }
.wishRow input { accent-color: var(--amber); width: 15px; height: 15px; }
.photoField { margin-bottom: 16px; }
.photoUpload { display: flex; align-items: center; gap: 10px; padding: 14px; background: var(--surface-2); border: 1.5px dashed var(--border); border-radius: 10px; color: var(--text-muted); font-size: 12.5px; cursor: pointer; }
.photoUpload:hover { border-color: var(--amber); color: var(--text); }
.photoPreviewWrap { position: relative; width: 100%; }
.photoPreview { width: 100%; max-height: 180px; object-fit: cover; border-radius: 10px; border: 1px solid var(--border); display: block; }
.photoRemove { position: absolute; top: 8px; right: 8px; background: rgba(20,24,27,0.8); border: none; color: var(--text); width: 26px; height: 26px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; }
.cardBadges { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
.cardThumb { width: 40px; height: 40px; object-fit: cover; border-radius: 8px; border: 1px solid var(--border); }
.detailPhoto { width: 100%; max-height: 220px; object-fit: cover; border-radius: 12px; margin-top: 14px; border: 1px solid var(--border); }
.field { display: block; margin-bottom: 14px; flex: 1; }
.fieldRow { display: flex; gap: 12px; }
.field span { display: block; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--text-muted); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.05em; }
.field input, .field textarea { width: 100%; background: var(--surface-2); border: 1px solid var(--border); border-radius: 8px; padding: 10px 12px; color: var(--text); font-family: 'Work Sans', sans-serif; font-size: 14px; resize: vertical; }
.field input:focus, .field textarea:focus, .typeToggle button:focus, .pickerCap:focus { outline: 2px solid var(--amber); outline-offset: 1px; }
.ratingPicker { display: flex; gap: 10px; }
.pickerCap { width: 38px; height: 38px; border-radius: 50%; border: 2px solid var(--border); background: transparent; color: var(--text); cursor: pointer; font-size: 14px; display: flex; align-items: center; justify-content: center; transition: all 0.12s ease; }
.modalActions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 6px; }
.ghostBtn, .primaryBtn { display: flex; align-items: center; gap: 6px; padding: 10px 18px; border-radius: 8px; font-weight: 600; font-size: 13px; cursor: pointer; border: 1px solid var(--border); }
.ghostBtn { background: transparent; color: var(--text-muted); }
.primaryBtn { background: var(--amber); color: #1A1503; border-color: var(--amber); }
.primaryBtn:disabled { opacity: 0.4; cursor: not-allowed; }
.detailTop { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
.detailName { font-family: 'Fraunces', serif; font-weight: 700; font-size: 24px; margin: 0 0 4px; }
.infoBox { margin-top: 18px; background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; padding: 14px; }
.infoBoxHead { display: flex; align-items: center; gap: 6px; font-family: 'JetBrains Mono', monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--amber); margin-bottom: 10px; }
.infoRow { display: flex; justify-content: space-between; gap: 12px; font-size: 13px; padding: 5px 0; border-bottom: 1px solid var(--border); }
.infoRow span:first-child { color: var(--text-muted); font-family: 'JetBrains Mono', monospace; font-size: 11px; flex-shrink: 0; }
.infoRow span:last-child { text-align: right; }
.infoNote { font-size: 12.5px; color: var(--text-muted); line-height: 1.5; margin: 10px 0 0; }
.wikiLink { display: inline-block; margin-top: 8px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--amber); text-decoration: none; }
.wikiLink:hover { text-decoration: underline; }
.exportArea { width: 100%; background: var(--surface-2); border: 1px solid var(--border); border-radius: 8px; padding: 10px; color: var(--text); font-family: 'JetBrains Mono', monospace; font-size: 11px; resize: vertical; }
.atlas { display: flex; flex-direction: column; gap: 10px; }
.atlasRow { display: grid; grid-template-columns: 130px 1fr 70px; align-items: center; gap: 10px; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 10px 14px; }
.atlasLabel { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.atlasFlag { font-size: 16px; }
.atlasBarTrack { height: 8px; background: var(--surface-2); border-radius: 6px; overflow: hidden; }
.atlasBar { height: 100%; background: linear-gradient(90deg, var(--green), var(--amber)); border-radius: 6px; }
.atlasStats { display: flex; flex-direction: column; align-items: flex-end; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--text-muted); }
.atlasAvg { color: var(--amber); }
@media (max-width: 480px) {
  .atlasRow { grid-template-columns: 100px 1fr 55px; }
  .fieldRow { flex-direction: column; gap: 0; }
}
`;
