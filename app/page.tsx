"use client";

import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faBottleDroplet, faCartShopping, faCheck, faChevronDown, faHeart, faMagnifyingGlass, faMinus, faPlus, faSliders, faTruckFast, faUser, faWineGlass } from "@fortawesome/free-solid-svg-icons";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

type Offer = { store: string; price: number; shipping: number; freeOver: number; stock: string; delivery: string };
type Wine = { id: number; name: string; region: string; year: number; type: string; score: number; colour: string; offers: Offer[]; history: { month: string; price: number }[] };

const wines: Wine[] = [
  { id: 1, name: "Quinta do Crasto Reserva", region: "Douro", year: 2021, type: "Tinto", score: 94, colour: "#722536", offers: [
    { store: "Vinatis", price: 27.9, shipping: 8.9, freeOver: 150, stock: "Em stock", delivery: "3–5 dias" },
    { store: "Garrafeira Nacional", price: 29.5, shipping: 5.9, freeOver: 75, stock: "Em stock", delivery: "1–2 dias" },
    { store: "Vinha.pt", price: 28.75, shipping: 0, freeOver: 50, stock: "Últimas unidades", delivery: "2–3 dias" },
  ], history: [{month:"Fev",price:31},{month:"Mar",price:30},{month:"Abr",price:29.5},{month:"Mai",price:30},{month:"Jun",price:28.5},{month:"Jul",price:27.9}] },
  { id: 2, name: "Louis Roederer Collection 244", region: "Champagne", year: 2019, type: "Champanhe", score: 95, colour: "#d4a557", offers: [
    { store: "Millésima", price: 59.9, shipping: 7.5, freeOver: 120, stock: "Em stock", delivery: "2–4 dias" },
    { store: "Decántalo", price: 57.45, shipping: 9.95, freeOver: 200, stock: "Em stock", delivery: "4–6 dias" },
    { store: "Vinatis", price: 61.2, shipping: 0, freeOver: 150, stock: "Em stock", delivery: "3–5 dias" },
  ], history: [{month:"Fev",price:65},{month:"Mar",price:64},{month:"Abr",price:62},{month:"Mai",price:63},{month:"Jun",price:60},{month:"Jul",price:57.45}] },
  { id: 3, name: "Esporão Reserva Branco", region: "Alentejo", year: 2023, type: "Branco", score: 91, colour: "#dbbd68", offers: [
    { store: "Portugal Vineyards", price: 13.95, shipping: 6.5, freeOver: 80, stock: "Em stock", delivery: "2–4 dias" },
    { store: "Vinha.pt", price: 14.5, shipping: 4.9, freeOver: 50, stock: "Em stock", delivery: "1–3 dias" },
    { store: "Garrafeira Nacional", price: 15.25, shipping: 0, freeOver: 75, stock: "Em stock", delivery: "1–2 dias" },
  ], history: [{month:"Fev",price:16},{month:"Mar",price:15.5},{month:"Abr",price:15.5},{month:"Mai",price:15},{month:"Jun",price:14.5},{month:"Jul",price:13.95}] },
];

const eur = (n: number) => new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" }).format(n);

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeType, setActiveType] = useState("Todos");
  const [selected, setSelected] = useState<Wine>(wines[0]);
  const [favs, setFavs] = useState<number[]>([2]);
  const [alerts, setAlerts] = useState<number[]>([]);
  const [cart, setCart] = useState<Record<number, number>>({ 1: 1, 3: 2 });
  const [tab, setTab] = useState("Descobrir");

  const visible = useMemo(() => wines.filter(w => (activeType === "Todos" || w.type === activeType) && `${w.name} ${w.region}`.toLowerCase().includes(query.toLowerCase())), [query, activeType]);
  const best = (w: Wine) => [...w.offers].sort((a,b) => a.price + a.shipping - b.price - b.shipping)[0];
  const cartItems = wines.filter(w => cart[w.id]);
  const subtotal = cartItems.reduce((sum,w) => sum + best(w).price * cart[w.id], 0);
  const cartShipping = cartItems.length ? 5.9 : 0;

  return (
    <main className="min-h-screen pb-24 lg:pb-0">
      <header className="sticky top-0 z-40 border-b border-wine-100 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <button onClick={() => setTab("Descobrir")} className="flex items-center gap-3" aria-label="Página inicial">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-wine-700 text-white"><FontAwesomeIcon icon={faWineGlass}/></span>
            <span className="serif text-2xl font-bold text-wine-900">Garrafeira</span>
          </button>
          <nav className="hidden items-center gap-8 text-sm font-semibold lg:flex">
            {["Descobrir", "A minha garrafeira", "Alertas"].map(x => <button key={x} onClick={() => setTab(x)} className={tab===x?"text-wine-700":"text-stone-500 hover:text-wine-700"}>{x}</button>)}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setTab("Alertas")} className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-wine-50" aria-label="Alertas"><FontAwesomeIcon icon={faBell}/>{alerts.length>0&&<span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-wine-600"/>}</button>
            <button onClick={() => setTab("Carrinho")} className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-wine-50" aria-label="Carrinho"><FontAwesomeIcon icon={faCartShopping}/><span className="absolute -right-1 -top-1 rounded-full bg-wine-700 px-1.5 text-[10px] text-white">{Object.values(cart).reduce((a,b)=>a+b,0)}</span></button>
            <button className="hidden h-10 w-10 place-items-center rounded-full bg-wine-100 text-wine-700 sm:grid" aria-label="Perfil"><FontAwesomeIcon icon={faUser}/></button>
          </div>
        </div>
      </header>

      {tab === "Descobrir" && <>
        <section className="wine-gradient text-white">
          <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8 lg:py-20">
            <div className="max-w-3xl rise">
              <p className="mb-4 text-xs font-bold uppercase tracking-[.25em] text-[#e2bd80]">Compare antes de brindar</p>
              <h1 className="serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">O vinho certo.<br/><span className="text-[#e2bd80]">Ao melhor preço.</span></h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75">Pesquise milhares de vinhos e champanhes. Nós comparamos preço, portes e entrega por si.</p>
              <div className="mt-8 flex max-w-2xl items-center rounded-2xl bg-white p-2 shadow-2xl">
                <FontAwesomeIcon icon={faMagnifyingGlass} className="ml-3 text-stone-400"/>
                <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Pesquise por vinho, região ou produtor…" className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-stone-900 outline-none"/>
                <button className="rounded-xl bg-wine-700 px-5 py-3 text-sm font-bold text-white hover:bg-wine-800">Pesquisar</button>
              </div>
              <div className="mt-5 flex flex-wrap gap-4 text-xs text-white/70"><span><FontAwesomeIcon icon={faCheck} className="mr-2 text-[#e2bd80]"/>6 lojas comparadas</span><span><FontAwesomeIcon icon={faCheck} className="mr-2 text-[#e2bd80]"/>Custo final real</span><span><FontAwesomeIcon icon={faCheck} className="mr-2 text-[#e2bd80]"/>Alertas gratuitos</span></div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><p className="text-xs font-bold uppercase tracking-widest text-gold">Seleção da semana</p><h2 className="serif mt-2 text-3xl font-semibold text-wine-900">Descobertas que valem a pena</h2></div>
            <div className="scrollbar-none flex gap-2 overflow-x-auto pb-1">{["Todos","Tinto","Branco","Champanhe"].map(t=><button key={t} onClick={()=>setActiveType(t)} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${activeType===t?"bg-wine-700 text-white":"border border-wine-100 bg-white text-stone-600"}`}>{t}</button>)}<button className="rounded-full border border-wine-100 bg-white px-4 py-2 text-sm"><FontAwesomeIcon icon={faSliders} className="mr-2"/>Filtros</button></div>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {visible.map((w,i) => { const offer=best(w); return <article key={w.id} className="rise overflow-hidden rounded-3xl border border-wine-100 bg-white shadow-soft" style={{animationDelay:`${i*80}ms`}}>
              <div className="relative flex h-52 items-center justify-center bg-gradient-to-br from-stone-50 to-wine-50">
                <div className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-wine-700 shadow">{w.score} pts</div>
                <button onClick={()=>setFavs(f=>f.includes(w.id)?f.filter(x=>x!==w.id):[...f,w.id])} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white shadow" aria-label="Adicionar aos favoritos"><FontAwesomeIcon icon={faHeart} className={favs.includes(w.id)?"text-wine-600":"text-stone-300"}/></button>
                <div className="relative h-36 w-12 rounded-b-xl rounded-t-md shadow-xl" style={{background:`linear-gradient(90deg,${w.colour},#201618 55%,${w.colour})`}}><div className="absolute -top-5 left-3 h-7 w-6 rounded-t-sm bg-stone-800"/><div className="absolute left-1 top-14 w-10 bg-[#eee3ca] px-1 py-3 text-center text-[6px] font-bold text-wine-900">{w.region.toUpperCase()}</div></div>
              </div>
              <div className="p-5"><div className="text-xs font-semibold uppercase tracking-wide text-stone-400">{w.region} · {w.year}</div><h3 className="serif mt-1 min-h-14 text-xl font-semibold text-wine-900">{w.name}</h3><div className="mt-4 flex items-end justify-between border-t border-stone-100 pt-4"><div><div className="text-xs text-stone-400">Melhor preço total</div><div className="text-2xl font-bold text-wine-700">{eur(offer.price+offer.shipping)}</div><div className="text-xs text-stone-500">{offer.store}</div></div><button onClick={()=>setSelected(w)} className="rounded-xl bg-wine-50 px-4 py-2.5 text-sm font-bold text-wine-700 hover:bg-wine-100">Comparar</button></div></div>
            </article>})}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-14 lg:px-8">
          <div className="grid overflow-hidden rounded-3xl bg-white shadow-soft lg:grid-cols-[.9fr_1.1fr]">
            <div className="bg-wine-900 p-7 text-white lg:p-10"><p className="text-xs font-bold uppercase tracking-widest text-gold">Comparador</p><h2 className="serif mt-3 text-3xl font-semibold">{selected.name}</h2><p className="mt-2 text-sm text-white/60">{selected.region} · {selected.year} · {selected.type}</p><div className="mt-8 h-40"><ResponsiveContainer width="100%" height="100%"><AreaChart data={selected.history}><defs><linearGradient id="price" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9ab64" stopOpacity={.55}/><stop offset="1" stopColor="#d9ab64" stopOpacity={0}/></linearGradient></defs><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill:"#ad9499",fontSize:11}}/><Tooltip formatter={(v)=>eur(Number(v))} contentStyle={{background:"#fff",border:0,borderRadius:12,color:"#2f0d15"}}/><Area type="monotone" dataKey="price" stroke="#d9ab64" strokeWidth={3} fill="url(#price)"/></AreaChart></ResponsiveContainer></div><div className="mt-4 flex items-center justify-between text-sm"><span className="text-white/55">Mínimo nos últimos 6 meses</span><b className="text-gold">{eur(Math.min(...selected.history.map(x=>x.price)))}</b></div></div>
            <div className="p-5 lg:p-8"><div className="mb-4 grid grid-cols-[1fr_auto] text-xs font-bold uppercase tracking-wide text-stone-400"><span>Loja e entrega</span><span>Custo final</span></div><div className="space-y-3">{[...selected.offers].sort((a,b)=>a.price+a.shipping-b.price-b.shipping).map((o,i)=><div key={o.store} className={`grid grid-cols-[1fr_auto] items-center gap-4 rounded-2xl border p-4 ${i===0?"border-wine-600 bg-wine-50":"border-stone-100"}`}><div><div className="flex items-center gap-2"><b className="text-sm">{o.store}</b>{i===0&&<span className="rounded-full bg-wine-700 px-2 py-0.5 text-[9px] font-bold uppercase text-white">Melhor</span>}</div><div className="mt-1 text-xs text-stone-500"><FontAwesomeIcon icon={faTruckFast} className="mr-1.5"/>{o.delivery} · <span className="text-emerald-700">{o.stock}</span></div><div className="mt-1 text-xs text-stone-400">Garrafa {eur(o.price)} · {o.shipping===0?"Portes grátis":`Portes ${eur(o.shipping)}`}</div></div><div className="text-right"><b className="text-lg text-wine-700">{eur(o.price+o.shipping)}</b><button onClick={()=>setCart(c=>({...c,[selected.id]:(c[selected.id]||0)+1}))} className="mt-1 block rounded-lg bg-wine-700 px-3 py-1.5 text-xs font-bold text-white">Adicionar</button></div></div>)}</div><button onClick={()=>setAlerts(a=>a.includes(selected.id)?a.filter(x=>x!==selected.id):[...a,selected.id])} className="mt-5 w-full rounded-xl border border-wine-200 py-3 text-sm font-bold text-wine-700"><FontAwesomeIcon icon={faBell} className="mr-2"/>{alerts.includes(selected.id)?"Alerta de preço ativo":"Criar alerta de preço"}</button></div>
          </div>
        </section>
      </>}

      {tab === "A minha garrafeira" && <Collection favs={favs} onRemove={id=>setFavs(f=>f.filter(x=>x!==id))}/>} 
      {tab === "Alertas" && <Alerts alerts={alerts} toggle={id=>setAlerts(a=>a.includes(id)?a.filter(x=>x!==id):[...a,id])}/>} 
      {tab === "Carrinho" && <Cart cart={cart} setCart={setCart} subtotal={subtotal} shipping={cartShipping}/>} 

      <nav className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-4 border-t border-wine-100 bg-white px-2 py-2 lg:hidden">{[["Descobrir",faMagnifyingGlass],["A minha garrafeira",faBottleDroplet],["Alertas",faBell],["Carrinho",faCartShopping]].map(([x,icon])=><button key={String(x)} onClick={()=>setTab(String(x))} className={`flex flex-col items-center gap-1 py-1 text-[10px] ${tab===x?"text-wine-700":"text-stone-400"}`}><FontAwesomeIcon icon={icon as typeof faBell} className="h-4"/><span>{x === "A minha garrafeira"?"Garrafeira":String(x)}</span></button>)}</nav>
    </main>
  );
}

function PageIntro({eyebrow,title,body}:{eyebrow:string;title:string;body:string}) { return <div className="mb-8"><p className="text-xs font-bold uppercase tracking-widest text-gold">{eyebrow}</p><h1 className="serif mt-2 text-4xl font-semibold text-wine-900">{title}</h1><p className="mt-2 text-stone-500">{body}</p></div> }

function Collection({favs,onRemove}:{favs:number[];onRemove:(id:number)=>void}) { const items=wines.filter(w=>favs.includes(w.id)); return <section className="mx-auto max-w-6xl px-4 py-12 lg:px-8"><PageIntro eyebrow="Coleção pessoal" title="A minha garrafeira" body="Os vinhos que guardou, sempre à mão."/><div className="grid gap-4 sm:grid-cols-2">{items.map(w=><div key={w.id} className="flex items-center gap-5 rounded-2xl bg-white p-5 shadow-soft"><div className="grid h-20 w-16 place-items-center rounded-xl bg-wine-50 text-2xl text-wine-700"><FontAwesomeIcon icon={faBottleDroplet}/></div><div className="flex-1"><h3 className="serif text-lg font-semibold">{w.name}</h3><p className="text-sm text-stone-500">{w.region} · {w.year}</p><p className="mt-2 text-sm font-bold text-wine-700">Desde {eur(Math.min(...w.offers.map(o=>o.price)))}</p></div><button onClick={()=>onRemove(w.id)} aria-label="Remover favorito"><FontAwesomeIcon icon={faHeart} className="text-wine-600"/></button></div>)}{!items.length&&<Empty text="Ainda não guardou nenhum vinho."/>}</div></section> }

function Alerts({alerts,toggle}:{alerts:number[];toggle:(id:number)=>void}) { return <section className="mx-auto max-w-4xl px-4 py-12 lg:px-8"><PageIntro eyebrow="Não perca uma descida" title="Alertas de preço" body="Acompanhe os vinhos favoritos e escolha o preço que quer pagar."/><div className="space-y-4">{wines.map(w=><div key={w.id} className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-soft sm:flex-row sm:items-center"><div className="flex-1"><h3 className="serif text-lg font-semibold">{w.name}</h3><p className="text-sm text-stone-500">Preço atual desde {eur(Math.min(...w.offers.map(o=>o.price)))}</p></div><label className="flex items-center gap-2 rounded-xl bg-stone-50 px-3 py-2 text-sm">Avisar abaixo de <input className="w-16 bg-transparent font-bold outline-none" defaultValue={Math.floor(Math.min(...w.offers.map(o=>o.price)))} aria-label={`Preço alvo para ${w.name}`}/>€</label><button onClick={()=>toggle(w.id)} className={`rounded-xl px-4 py-2 text-sm font-bold ${alerts.includes(w.id)?"bg-wine-700 text-white":"border border-wine-200 text-wine-700"}`}>{alerts.includes(w.id)?"Ativo":"Ativar"}</button></div>)}</div></section> }

function Cart({cart,setCart,subtotal,shipping}:{cart:Record<number,number>;setCart:React.Dispatch<React.SetStateAction<Record<number,number>>>;subtotal:number;shipping:number}) { const items=wines.filter(w=>cart[w.id]); const change=(id:number,d:number)=>setCart(c=>{const n=Math.max(0,(c[id]||0)+d);const copy={...c};if(n)copy[id]=n;else delete copy[id];return copy}); return <section className="mx-auto max-w-5xl px-4 py-12 lg:px-8"><PageIntro eyebrow="Compra otimizada" title="Carrinho inteligente" body="Agrupamos as garrafas para reduzir o custo total da sua encomenda."/><div className="grid gap-6 lg:grid-cols-[1fr_340px]"><div className="space-y-3">{items.map(w=>{const o=[...w.offers].sort((a,b)=>a.price+a.shipping-b.price-b.shipping)[0];return <div key={w.id} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-soft"><div className="hidden h-16 w-12 rounded bg-wine-50 sm:block"/><div className="flex-1"><h3 className="serif font-semibold">{w.name}</h3><p className="text-xs text-stone-500">{o.store} · {eur(o.price)} cada</p></div><div className="flex items-center gap-3 rounded-xl border border-stone-200 p-1"><button onClick={()=>change(w.id,-1)} className="grid h-7 w-7 place-items-center" aria-label="Diminuir"><FontAwesomeIcon icon={faMinus}/></button><b>{cart[w.id]}</b><button onClick={()=>change(w.id,1)} className="grid h-7 w-7 place-items-center" aria-label="Aumentar"><FontAwesomeIcon icon={faPlus}/></button></div></div>})}{!items.length&&<Empty text="O carrinho está vazio."/>}</div><aside className="h-fit rounded-3xl bg-wine-900 p-6 text-white"><h2 className="serif text-2xl font-semibold">Resumo otimizado</h2><div className="mt-6 space-y-3 text-sm text-white/65"><div className="flex justify-between"><span>Garrafas</span><span>{eur(subtotal)}</span></div><div className="flex justify-between"><span>Portes combinados</span><span>{eur(shipping)}</span></div><div className="flex justify-between border-t border-white/15 pt-4 text-lg font-bold text-white"><span>Total</span><span>{eur(subtotal+shipping)}</span></div></div><div className="mt-5 rounded-xl bg-white/10 p-3 text-xs text-white/70"><FontAwesomeIcon icon={faCheck} className="mr-2 text-gold"/>Poupa {eur(8.95)} com o agrupamento recomendado.</div><button className="mt-5 w-full rounded-xl bg-[#d9ab64] py-3 font-bold text-wine-900">Continuar para as lojas</button></aside></div></section> }

function Empty({text}:{text:string}) { return <div className="col-span-full rounded-2xl border border-dashed border-wine-200 bg-white p-12 text-center text-stone-500">{text}</div> }
