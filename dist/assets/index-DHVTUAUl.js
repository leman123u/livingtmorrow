(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();const di=`<!-- LIVING TOMORROW page template: {{ value }} holes, <sc-for> loops and <sc-if> branches are filled by src/runtime.js -->
<div id="top" class="lt-root" style="--accent: {{accent}}">

<!-- ============ NAV ============ -->
<header class="hdr">
<div class="wrap hdr-in">
<a class="brand" href="#top" onClick="{{ closeMenu }}"><span class="brand-mark" aria-hidden="true">LT</span><span class="brand-name">Living Tomorrow</span></a>
<nav id="primary-nav" class="nav {{ menuCls }}" aria-label="Primary">
<a href="#residences" onClick="{{ closeMenu }}">Residences</a>
<a href="#rooms" onClick="{{ closeMenu }}">Rooms</a>
<a href="#atelier" onClick="{{ closeMenu }}">Atelier</a>
<a href="#light" onClick="{{ closeMenu }}">Light</a>
<a href="#collection" onClick="{{ closeMenu }}">Collection <span class="count">{{savedCount}}</span></a>
<a class="btn btn-dark btn-sm nav-cta" href="#visit" onClick="{{ closeMenu }}">Private viewing</a>
</nav>
<div class="hdr-actions">
<lt-auth></lt-auth>
<a class="btn btn-dark btn-sm hdr-cta lt-btn" href="#visit">Private viewing</a>
<button class="burger" type="button" aria-label="Menu" aria-expanded="{{ menuOpen }}" aria-controls="primary-nav" onClick="{{ toggleMenu }}"><span></span><span></span></button>
</div>
</div>
</header>

<main>
<!-- ============ HERO ============ -->
<section class="hero" aria-label="Introduction" onMouseMove="{{ heroMove }}">
<div class="wrap hero-grid">
<div class="hero-copy">
<p class="eyebrow lt-rise"><span class="dot lt-pulse"></span>An exhibition of future residences</p>
<h1 class="display lt-rise2" aria-label="Living, shaped by light">Living, shaped<br>by <em>light.</em></h1>
<p class="lead lt-rise3">Walk through six speculative houses, step inside their rooms, and compose your own — material by material, hour by hour.</p>
<div class="hero-cta lt-rise3">
<a class="btn btn-dark lt-btn" href="#atelier">Enter the Atelier <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
<a class="btn btn-ghost lt-btn" href="#residences">View the residences</a>
</div>
<dl class="stats lt-rise3">
<div><dt>Residences</dt><dd>06</dd></div>
<div><dt>Rooms</dt><dd>03</dd></div>
<div><dt>Light scenes</dt><dd>05</dd></div>
</dl>
</div>
<div class="hero-stage">
<div class="hero-arch">
<div class="hero-glow" aria-hidden="true"></div>
<div aria-hidden="true" class="hero-model">
<div class="p3 lt-hero3d" style="position: absolute; left: 50%; top: 60%; width: 0; height: 0; transform: {{ heroT }}; transition: transform 1.2s cubic-bezier(.2,.7,.1,1)">
<div class="p3 lt-spin" style="position: absolute; left: 0; top: 0; width: 0; height: 0">
<div class="p3" style="position: absolute; left: 0; top: 0; width: 0; height: 0; transform: translate3d(0px, 150px, 0px)">
<sc-for list="{{ heroFaces }}" as="f" hint-placeholder-count="0">
<div style="position: absolute; left: 0; top: 0; width: {{f.w}}px; height: {{f.h}}px; transform-origin: 0 0; transform: {{f.t}}; background-color: {{f.c}}; background-image: {{f.img}}; background-size: {{f.sz}}; box-shadow: {{f.glow}}"></div>
</sc-for>
</div>
</div>
</div>
</div>
</div>
<span class="chip"><span class="dot lt-pulse"></span>Model rotating · move to tilt</span>
</div>
</div>
</section>

<!-- ============ MARQUEE ============ -->
<div class="mq" aria-hidden="true">
<div class="mq-track lt-marquee">
<sc-for list="{{ marquee }}" as="m" hint-placeholder-count="12">
<span class="mq-item">{{m.name}}<i>{{m.place}}</i><b></b></span>
</sc-for>
</div>
</div>

<!-- ============ MANIFESTO ============ -->
<section class="sec" aria-labelledby="manifesto-h">
<div class="wrap mf">
<div class="mf-lead">
<p class="eyebrow">00 — Premise</p>
<h2 id="manifesto-h" class="title">Tomorrow’s luxury is not more space. It is <em>better light</em>, honest material, and rooms that answer to the hour.</h2>
</div>
<div class="mf-list">
<div class="mf-item"><span class="num">01</span><div><h3>Light is a material</h3><p>Every room here is rendered under a living sky. Change the hour and the stone, wood and fabric change with it.</p></div></div>
<div class="mf-item"><span class="num">02</span><div><h3>Rooms that change their mood</h3><p>Instead of more furniture, more range: one room that can be dawn-quiet, noon-bright or lamp-warm at night.</p></div></div>
<div class="mf-item"><span class="num">03</span><div><h3>Built to be kept</h3><p>Earth, stone, timber, lime. Materials that age into character rather than out of fashion.</p></div></div>
</div>
</div>
</section>

<!-- ============ RESIDENCES ============ -->
<section id="residences" class="sec sec-top0" aria-labelledby="res-h">
<div class="wrap">
<div class="sec-head">
<div><p class="eyebrow">01 — The collection</p><h2 id="res-h" class="title">Six residences</h2></div>
<p class="sub">Concept houses for six climates. Pick one to see its massing model, then step inside to furnish it.</p>
</div>
<div class="res-grid">
<ol class="res-list">
<sc-for list="{{ projItems }}" as="p" hint-placeholder-count="6">
<li>
<button class="res-row lt-row" type="button" onClick="{{p.pick}}" aria-pressed="{{p.pressed}}" style="background: {{p.bg}}; color: {{p.fg}}">
<span class="res-num">{{p.num}}</span>
<span class="res-name"><strong>{{p.name}}</strong><small>{{p.place}}</small></span>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
</button>
</li>
</sc-for>
</ol>
<article class="res-feature">
<div class="res-stage" style="background: {{proj.ground}}">
<div aria-hidden="true" class="res-grid-lines"></div>
<div role="img" aria-label="{{proj.alt}}" style="position: absolute; inset: 0; perspective: 2000px; perspective-origin: 50% 30%">
<div class="p3" style="position: absolute; left: 50%; top: 60%; width: 0; height: 0; transform: {{ projT }}">
<div class="p3 lt-spin-model" style="position: absolute; left: 0; top: 0; width: 0; height: 0">
<div class="p3" style="position: absolute; left: 0; top: 0; width: 0; height: 0; transform: {{ projLift }}">
<sc-for list="{{ projFaces }}" as="f" hint-placeholder-count="0">
<div style="position: absolute; left: 0; top: 0; width: {{f.w}}px; height: {{f.h}}px; transform-origin: 0 0; transform: {{f.t}}; background-color: {{f.c}}; background-image: {{f.img}}; background-size: {{f.sz}}; box-shadow: {{f.glow}}"></div>
</sc-for>
</div>
</div>
</div>
</div>
<div class="stage-cap"><span>Massing model · {{proj.num}} / 06</span><span class="muted">{{proj.coords}}</span></div>
<div class="stage-nav">
<button class="icon-btn lt-btn" type="button" onClick="{{ projPrev }}" aria-label="Previous residence"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M19 12H5M11 6l-6 6 6 6"></path></svg></button>
<button class="icon-btn lt-btn" type="button" onClick="{{ projNext }}" aria-label="Next residence"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
</div>
<div class="stage-foot"><span class="big-num">{{proj.num}}</span><span>{{proj.climate}}</span></div>
</div>
<div class="res-info">
<div class="res-text">
<h3>{{proj.name}}</h3>
<p class="meta">{{proj.place}} · {{proj.year}}</p>
<p class="body">{{proj.concept}}</p>
</div>
<div class="res-facts">
<div class="fact"><span>Programme</span><span>{{proj.program}}</span></div>
<div class="fact"><span>Levels</span><span>{{proj.levels}}</span></div>
<div class="fact"><span>Strategy</span><span>{{proj.strategy}}</span></div>
<div class="mats">
<sc-for list="{{ proj.materials }}" as="mt" hint-placeholder-count="3">
<span class="mat"><i style="background: {{mt.c}}"></i>{{mt.name}}</span>
</sc-for>
</div>
<a class="btn btn-dark btn-block lt-btn" href="#atelier" onClick="{{ enterProject }}">Furnish its {{proj.roomLabel}}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
</div>
</div>
</article>
</div>
</div>
</section>

<!-- ============ ROOMS GATEWAY ============ -->
<section id="rooms" class="sec tint" aria-labelledby="rooms-h">
<div class="wrap">
<div class="sec-head">
<div><p class="eyebrow">02 — Interiors</p><h2 id="rooms-h" class="title">Three rooms</h2></div>
<p class="sub">Each room is a working model. Choose one to open it in the Atelier, where every surface and every hour is yours to set.</p>
</div>
<div class="room-grid">
<sc-for list="{{ roomCards }}" as="r" hint-placeholder-count="3">
<a class="lt-card room-card" href="#atelier" onClick="{{r.pick}}" style="border-color: {{r.border}}; background: {{r.bg}}">
<div class="room-top"><span>Room {{r.num}}</span><span>Plan 1:50</span></div>
<div aria-hidden="true" class="room-plan">
<div style="position: relative; width: {{r.pw}}px; height: {{r.ph}}px">
<sc-for list="{{ r.plan }}" as="q" hint-placeholder-count="8">
<span style="position: absolute; left: {{q.l}}px; top: {{q.t}}px; width: {{q.w}}px; height: {{q.h}}px; background: {{q.bg}}; border: 1px solid {{q.bd}}; border-radius: {{q.r}}; box-sizing: border-box"></span>
</sc-for>
</div>
</div>
<div class="room-text"><h3>{{r.title}}</h3><p>{{r.desc}}</p></div>
<span class="room-link">Open in the Atelier <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></span>
</a>
</sc-for>
</div>
</div>
</section>

<!-- ============ ATELIER ============ -->
<section id="atelier" class="sec dark" aria-labelledby="atelier-h">
<div class="wrap">
<div class="sec-head">
<div><p class="eyebrow">03 — Atelier</p><h2 id="atelier-h" class="title">Compose a room</h2></div>
<div role="group" aria-label="Choose a room" class="seg">
<sc-for list="{{ roomTabs }}" as="t" hint-placeholder-count="3">
<button class="lt-btn" type="button" onClick="{{t.pick}}" aria-pressed="{{t.pressed}}" style="background: {{t.bg}}; color: {{t.fg}}">{{t.label}}</button>
</sc-for>
</div>
</div>

<div class="lt-atelier">
<!-- STAGE -->
<div class="at-main">
<div class="stage" ref="{{ setStage }}" onPointerDown="{{ dragStart }}" onPointerMove="{{ dragMove }}" onPointerUp="{{ dragEnd }}" onPointerLeave="{{ dragEnd }}" style="background: {{ stageBg }}; cursor: {{ stageCursor }}">
<div role="img" aria-label="{{ stageAlt }}" style="position: absolute; inset: 0; perspective: 2400px; perspective-origin: 50% 32%; opacity: {{ roomOpacity }}; transition: opacity .35s ease">
<div class="p3" style="position: absolute; left: 50%; top: 58%; width: 0; height: 0; transform: {{ camT }}; transition: {{ camTr }}">
<sc-for list="{{ faces }}" as="f" hint-placeholder-count="0">
<div class="lt-face" style="position: absolute; left: 0; top: 0; width: {{f.w}}px; height: {{f.h}}px; transform-origin: 0 0; transform: {{f.t}}; background-color: {{f.c}}; background-image: {{f.img}}; background-size: {{f.sz}}; box-shadow: {{f.glow}}"></div>
</sc-for>
</div>
</div>
<div class="stage-title"><span>{{ roomTitle }}</span><small>{{ sceneLine }}</small></div>
<div class="stage-hint"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3v18M3 12h18M7 7l-4 5 4 5M17 7l4 5-4 5"></path></svg>Drag to orbit</div>
<div class="stage-ctrls">
<div role="group" aria-label="Camera" class="glass-group">
<sc-for list="{{ viewBtns }}" as="v" hint-placeholder-count="3">
<button class="lt-btn" type="button" onClick="{{v.pick}}" aria-pressed="{{v.pressed}}" style="background: {{v.bg}}; color: {{v.fg}}">{{v.label}}</button>
</sc-for>
</div>
<div class="orbit">
<label for="yaw">Orbit</label>
<input id="yaw" type="range" min="-50" max="60" step="1" value="{{ yawVal }}" onChange="{{ onYaw }}">
</div>
</div>
</div>

<!-- board + spec -->
<div class="at-sub">
<div class="board">
<span class="board-cap">Material board · lit at {{ kelvinVal }} K</span>
<sc-for list="{{ board }}" as="b" hint-placeholder-count="5">
<div style="position: absolute; left: {{b.l}}; top: {{b.t}}; width: {{b.w}}; height: {{b.h}}; transform: rotate({{b.r}}deg); background-color: {{b.c}}; background-image: {{b.img}}; background-size: {{b.sz}}; box-shadow: 0 18px 30px -12px rgba(0,0,0,.45); border-radius: 6px; transition: background-color .9s ease; z-index: {{b.z}}">
<span class="board-tag">{{b.label}}</span>
</div>
</sc-for>
</div>
<div class="spec">
<sc-for list="{{ specRows }}" as="s" hint-placeholder-count="5">
<div class="spec-row"><span>{{s.slot}}</span><span><b>{{s.name}}</b><i> — {{s.finish}}</i></span></div>
</sc-for>
<p>{{ roomDesc }}</p>
</div>
</div>
</div>

<!-- PANEL -->
<aside class="lt-panel" aria-label="Room controls">
<div class="panel-sec">
<div class="panel-head"><h3>Materials</h3><span>5 surfaces</span></div>
<div role="group" aria-label="Surface" class="slot-tabs">
<sc-for list="{{ slotTabs }}" as="s" hint-placeholder-count="5">
<button class="lt-btn" type="button" onClick="{{s.pick}}" aria-pressed="{{s.pressed}}" style="border-color: {{s.border}}; background: {{s.bg}}">
<span aria-hidden="true" style="background-color: {{s.c}}; background-image: {{s.img}}; background-size: {{s.sz}}"></span>{{s.label}}</button>
</sc-for>
</div>
<div class="swatches">
<sc-for list="{{ options }}" as="o" hint-placeholder-count="5">
<button class="lt-swatch" type="button" onClick="{{o.pick}}" aria-pressed="{{o.pressed}}" aria-label="{{o.name}}">
<span class="sw" style="background-color: {{o.c}}; background-image: {{o.img}}; background-size: {{o.sz}}; box-shadow: {{o.ring}}"></span>
<span class="sw-name" style="color: {{o.fg}}">{{o.name}}</span>
</button>
</sc-for>
</div>
<div class="detail">
<div aria-hidden="true" class="detail-sw" style="background-color: {{detail.c}}; background-image: {{detail.img}}; background-size: {{detail.sz}}"></div>
<div class="detail-text">
<span class="detail-k">Detail · {{detail.slot}}</span>
<strong>{{detail.name}}</strong>
<span class="muted">{{detail.finish}}</span>
<span>{{detail.note}}</span>
</div>
</div>
</div>
<div class="panel-sec">
<div class="panel-head"><h3>Light</h3><span>{{ sceneTime }}</span></div>
<div role="group" aria-label="Light scene" class="scene-btns">
<sc-for list="{{ sceneBtns }}" as="s" hint-placeholder-count="5">
<button class="lt-btn" type="button" onClick="{{s.pick}}" aria-pressed="{{s.pressed}}" style="color: {{s.fg}}">
<span style="background: {{s.sky}}; box-shadow: {{s.ring}}"></span>{{s.name}}</button>
</sc-for>
</div>
<div class="slider"><div><label for="lt-int">Intensity</label><span>{{ intensityPct }}%</span></div>
<input id="lt-int" type="range" min="10" max="130" step="1" value="{{ intensityVal }}" onChange="{{ onIntensity }}"></div>
<div class="slider"><div><label for="lt-k">Colour temperature</label><span>{{ kelvinVal }} K</span></div>
<input id="lt-k" class="kelvin" type="range" min="2200" max="7500" step="50" value="{{ kelvinVal }}" onChange="{{ onKelvin }}"></div>
<button class="lt-btn lamps" type="button" onClick="{{ toggleLamps }}" aria-pressed="{{ lampsPressed }}" style="border-color: {{ lampsBorder }}; background: {{ lampsBg }}">
<span><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"></path></svg>Lamps</span>
<em style="color: {{ lampsFg }}">{{ lampsLabel }}</em>
</button>
</div>
<div class="panel-sec panel-actions">
<button class="btn btn-accent btn-block lt-btn" type="button" onClick="{{ save }}">Save to my residence<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 5v14M5 12h14"></path></svg></button>
<button class="btn btn-outline-light btn-block lt-btn" type="button" onClick="{{ surprise }}">Compose for me</button>
<p aria-live="polite" class="saved-msg">{{ savedMsg }}</p>
</div>
</aside>
</div>
</div>
</section>

<!-- ============ LIGHT STUDIES ============ -->
<section id="light" class="sec" aria-labelledby="light-h">
<div class="wrap">
<div class="sec-head">
<div><p class="eyebrow">04 — Light studies</p><h2 id="light-h" class="title">One day, five rooms</h2></div>
<p class="sub">The same room changes completely across a single day. Pick an hour to light the Atelier with it.</p>
</div>
<div class="study-grid">
<sc-for list="{{ studies }}" as="s" hint-placeholder-count="5">
<a class="lt-card study" href="#atelier" onClick="{{s.pick}}" style="background: {{s.sky}}; border-color: {{s.border}}">
<span class="study-time">{{s.time}}</span>
<span class="study-body"><strong>{{s.name}}</strong><span>{{s.desc}}</span><small>{{s.k}} K · {{s.state}}</small></span>
</a>
</sc-for>
</div>
</div>
</section>

<!-- ============ COLLECTION ============ -->
<section id="collection" class="sec tint" aria-labelledby="col-h">
<div class="wrap">
<div class="sec-head">
<div><p class="eyebrow">05 — Your residence</p><h2 id="col-h" class="title">Saved compositions</h2></div>
<p class="sub">Everything you save in the Atelier gathers here. Reopen a composition to keep refining it, or bring them to a private viewing.</p>
</div>
<sc-if value="{{ noSaved }}" hint-placeholder-val="{{ true }}">
<div class="empty">
<div><strong>Nothing saved yet</strong><span>Compose a room, then press “Save to my residence”.</span></div>
<a class="btn btn-dark lt-btn" href="#atelier">Go to the Atelier</a>
</div>
</sc-if>
<sc-if value="{{ hasSaved }}" hint-placeholder-val="{{ false }}">
<div class="saved-grid">
<sc-for list="{{ saved }}" as="c" hint-placeholder-count="2">
<article class="saved">
<div aria-hidden="true" class="saved-sky" style="background: {{c.sky}}"></div>
<div class="saved-chips">
<sc-for list="{{ c.chips }}" as="ch" hint-placeholder-count="5">
<span style="background-color: {{ch.c}}; background-image: {{ch.img}}; background-size: {{ch.sz}}"></span>
</sc-for>
</div>
<div class="saved-body">
<span class="eyebrow">Composition {{c.num}}</span>
<strong>{{c.title}}</strong>
<span class="muted">{{c.summary}}</span>
<div class="saved-actions">
<a class="btn btn-dark btn-sm lt-btn" href="#atelier" onClick="{{c.restore}}">Reopen</a>
<button class="icon-btn icon-btn-line lt-btn" type="button" onClick="{{c.remove}}" aria-label="Remove composition {{c.num}}"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>
</div>
</div>
</article>
</sc-for>
</div>
</sc-if>
</div>
</section>

<!-- ============ VISIT ============ -->
<section id="visit" class="sec" aria-labelledby="visit-h">
<div class="wrap">
<div class="visit">
<div class="visit-copy">
<p class="eyebrow">06 — Visit</p>
<h2 id="visit-h" class="title">Request a private <em>viewing</em></h2>
<p class="sub">Walk the full-scale rooms with a host. Your saved compositions are prepared before you arrive, lit at the hours you chose.</p>
</div>
<div class="visit-form">
<sc-if value="{{ notSent }}" hint-placeholder-val="{{ true }}">
<div class="form">
<div class="field"><label for="v-name">Name</label>
<input id="v-name" type="text" value="{{ vName }}" onChange="{{ onVName }}" autocomplete="name"></div>
<div class="field"><label for="v-email">Email</label>
<input id="v-email" type="email" value="{{ vEmail }}" onChange="{{ onVEmail }}" autocomplete="email"></div>
<div class="field"><span class="label">Day</span>
<div role="group" aria-label="Day" class="pills">
<sc-for list="{{ days }}" as="d" hint-placeholder-count="3">
<button class="pill lt-btn" type="button" onClick="{{d.pick}}" aria-pressed="{{d.pressed}}" style="background: {{d.bg}}; color: {{d.fg}}">{{d.label}}</button>
</sc-for>
</div></div>
<div class="field"><span class="label">Hour</span>
<div role="group" aria-label="Hour" class="pills">
<sc-for list="{{ times }}" as="d" hint-placeholder-count="3">
<button class="pill lt-btn" type="button" onClick="{{d.pick}}" aria-pressed="{{d.pressed}}" style="background: {{d.bg}}; color: {{d.fg}}">{{d.label}}</button>
</sc-for>
</div></div>
<p aria-live="polite" class="form-err">{{ vErr }}</p>
<button class="btn btn-accent btn-block lt-btn" type="button" onClick="{{ submitVisit }}">Request viewing<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
</div>
</sc-if>
<sc-if value="{{ sent }}" hint-placeholder-val="{{ false }}">
<div role="status" class="sent">
<span class="eyebrow">Request received</span>
<strong>Thank you, {{ vName }}.</strong>
<span>{{ sentLine }}</span>
<button class="btn btn-outline-light btn-sm lt-btn" type="button" onClick="{{ resetVisit }}">Change request</button>
</div>
</sc-if>
</div>
</div>
</div>
</section>
</main>

<!-- ============ FOOTER ============ -->
<footer class="ftr">
<div class="wrap">
<div class="ftr-top">
<a href="#top" class="ftr-brand" aria-label="Back to top">Living <em>Tomorrow</em></a>
<nav class="ftr-links" aria-label="Footer">
<a href="#residences">Residences</a>
<a href="#rooms">Rooms</a>
<a href="#atelier">Atelier</a>
<a href="#light">Light</a>
<a href="#visit">Visit</a>
</nav>
</div>
<div class="ftr-bot"><span>A speculative exhibition. All residences are concept studies.</span><a href="#top">Back to top ↑</a></div>
</div>
</footer>
</div>
`;class ui{constructor(e){this.props=e||{},this.state={},this.__q=!1}setState(e){var t=typeof e=="function"?e(this.state,this.props):e;this.state=Object.assign({},this.state,t),this.__schedule()}forceUpdate(){this.__schedule()}__schedule(){if(!this.__q){this.__q=!0;var e=this;Promise.resolve().then(function(){e.__q=!1,e.__render()})}}}var hi=/\{\{\s*([^}]+?)\s*\}\}/g,Dt=/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;function Pe(n,e){if(e==="true")return!0;if(e==="false")return!1;if(e==="null")return null;if(/^-?\d+(\.\d+)?$/.test(e))return Number(e);for(var t=e.split("."),r=n,s=0;s<t.length;s++){if(r==null)return;r=r[t[s]]}return r}function xn(n,e){return n.replace(hi,function(t,r){var s=Pe(e,r);return s==null?"":String(s)})}var kn={onclick:"click",onchange:"input",oninput:"input",onmousemove:"mousemove",onpointerdown:"pointerdown",onpointermove:"pointermove",onpointerup:"pointerup",onpointerleave:"pointerleave",onsubmit:"submit",onkeydown:"keydown"};function pi(n,e,t){if(n.nodeType===3){var r=n.nodeValue;t.push(document.createTextNode(r.indexOf("{{")>=0?xn(r,e):r));return}if(n.nodeType===1){var s=n.localName;if(s==="sc-for"){for(var i=Pe(e,(n.getAttribute("list").match(Dt)||[])[1])||[],a=n.getAttribute("as")||"item",o=0;o<i.length;o++){var c=Object.create(e);c[a]=i[o],c.$index=o,nt(n,c,t)}return}if(s==="sc-if"){var l=(n.getAttribute("value")||"").match(Dt);l&&Pe(e,l[1])&&nt(n,e,t);return}for(var u=n.namespaceURI&&n.namespaceURI!=="http://www.w3.org/1999/xhtml"?document.createElementNS(n.namespaceURI,n.tagName):document.createElement(s),p=0;p<n.attributes.length;p++){var f=n.attributes[p],g=f.name,_=f.value;if(g.indexOf("hint-")!==0){var T=_.match(Dt),P=g.toLowerCase();if(kn[P]){var b=T?Pe(e,T[1]):null;typeof b=="function"&&((u.__h||(u.__h={}))[kn[P]]=b);continue}if(P==="ref"){var y=T?Pe(e,T[1]):null;typeof y=="function"&&(u.__ref=y);continue}var x=T?Pe(e,T[1]):_.indexOf("{{")>=0?xn(_,e):_;if(x===!1||x==null){/^aria-/.test(g)&&u.setAttribute(g,"false");continue}u.setAttribute(g,x===!0?/^aria-/.test(g)?"true":"":String(x))}}var L=[];nt(n,e,L);for(var B=0;B<L.length;B++)u.appendChild(L[B]);t.push(u)}}function nt(n,e,t){for(var r=n.content||n,s=r.firstChild;s;s=s.nextSibling)pi(s,e,t)}function br(n,e){if(n.__h=e||null,!!e){n.__bound=n.__bound||{};for(var t in e)n.__bound[t]||(n.__bound[t]=!0,function(r){n.addEventListener(r,function(s){var i=n.__h&&n.__h[r];i&&i(s)})}(t))}}function lt(n){if(n.nodeType===1){n.__h&&br(n,n.__h),n.__ref&&(n.__refFn=n.__ref,n.__ref(n));for(var e=n.firstChild;e;e=e.nextSibling)lt(e)}}function vr(n,e){if(n.nodeType!==e.nodeType||n.nodeName!==e.nodeName){n.parentNode.replaceChild(e,n),lt(e);return}if(n.nodeType===3){n.nodeValue!==e.nodeValue&&(n.nodeValue=e.nodeValue);return}var t,r;for(t=n.attributes.length-1;t>=0;t--)r=n.attributes[t].name,e.hasAttribute(r)||n.removeAttribute(r);for(t=0;t<e.attributes.length;t++)r=e.attributes[t],n.getAttribute(r.name)!==r.value&&n.setAttribute(r.name,r.value);if(n.nodeName==="INPUT"&&e.hasAttribute("value")){var s=e.getAttribute("value");n.value!==s&&!(document.activeElement===n&&n.type!=="range")&&(n.value=s),n.type==="range"&&n.value!==s&&(n.value=s)}br(n,e.__h),e.__ref&&n.__refFn!==e.__ref&&(n.__refFn=e.__ref,e.__ref(n));var i=n.childNodes,a=Array.prototype.slice.call(e.childNodes);for(t=0;t<a.length;t++)t<i.length?vr(i[t],a[t]):(n.appendChild(a[t]),lt(a[t]));for(;i.length>a.length;)n.removeChild(i[i.length-1])}function fi(n,e,t,r){var s=new n(r),i=!0;return s.__render=function(){var a=s.renderVals(),o=[];nt(e,a,o);var c=document.createElement("div");if(o.forEach(function(u){c.appendChild(u)}),i){for(i=!1;c.firstChild;){var l=c.firstChild;t.appendChild(l),lt(l)}s.componentDidMount&&s.componentDidMount()}else vr(t,function(){for(var u=t.cloneNode(!1);c.firstChild;)u.appendChild(c.firstChild);return u}())},s.__render(),s}function K(n){return n=String(n).replace("#",""),[parseInt(n.slice(0,2),16),parseInt(n.slice(2,4),16),parseInt(n.slice(4,6),16)]}function ze(n,e,t){return[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t]}function Se(n){return Math.max(0,Math.min(255,Math.round(n)))}function J(n,e){return e==null?"rgb("+Se(n[0])+","+Se(n[1])+","+Se(n[2])+")":"rgba("+Se(n[0])+","+Se(n[1])+","+Se(n[2])+","+e+")"}function Ot(n){var e=n/100,t,r,s;return e<=66?(t=255,r=99.4708*Math.log(e)-161.1196,s=e<=19?0:138.5177*Math.log(e-10)-305.0448):(t=329.6987*Math.pow(e-60,-.1332),r=288.1222*Math.pow(e-60,-.0755),s=255),[Math.max(0,Math.min(255,t)),Math.max(0,Math.min(255,r)),Math.max(0,Math.min(255,s))]}function Nt(n,e,t){return function(r,s){return[r[0]*(e[0]+n[0]*s)*t,r[1]*(e[1]+n[1]*s)*t,r[2]*(e[2]+n[2]*s)*t]}}var An=[236,232,224],ge={none:{img:"none",sz:"auto"},planks:{img:"repeating-linear-gradient(90deg, rgba(0,0,0,.22) 0 1px, transparent 1px 64px), repeating-linear-gradient(90deg, rgba(255,255,255,.05) 0 9px, transparent 9px 21px), repeating-linear-gradient(0deg, rgba(0,0,0,.10) 0 1px, transparent 1px 190px)",sz:"auto"},wood:{img:"repeating-linear-gradient(90deg, rgba(0,0,0,.10) 0 1px, transparent 1px 17px), repeating-linear-gradient(90deg, rgba(255,255,255,.05) 0 5px, transparent 5px 11px)",sz:"auto"},fluted:{img:"repeating-linear-gradient(90deg, rgba(0,0,0,.30) 0 2px, rgba(255,255,255,.08) 2px 6px, transparent 6px 14px)",sz:"auto"},stone:{img:"repeating-linear-gradient(0deg, rgba(255,255,255,.09) 0 2px, transparent 2px 11px), repeating-linear-gradient(0deg, rgba(0,0,0,.07) 0 1px, transparent 1px 27px), linear-gradient(90deg, rgba(0,0,0,.14) 0 1px, transparent 1px)",sz:"auto, auto, 180px 100%"},tiles:{img:"linear-gradient(90deg, rgba(0,0,0,.35) 0 1px, transparent 1px), linear-gradient(0deg, rgba(0,0,0,.35) 0 1px, transparent 1px), radial-gradient(ellipse at 30% 30%, rgba(255,255,255,.07), transparent 70%)",sz:"150px 150px, 150px 150px, 150px 150px"},terrazzo:{img:"radial-gradient(circle at 20% 30%, rgba(60,50,40,.5) 0 2px, transparent 3px), radial-gradient(circle at 70% 65%, rgba(255,255,255,.65) 0 2.5px, transparent 3.5px), radial-gradient(circle at 45% 85%, rgba(160,80,50,.5) 0 3px, transparent 4px), radial-gradient(circle at 85% 15%, rgba(90,110,100,.5) 0 2px, transparent 3px)",sz:"34px 34px, 41px 41px, 53px 53px, 29px 29px"},plaster:{img:"radial-gradient(ellipse at 25% 20%, rgba(255,255,255,.12), transparent 55%), radial-gradient(ellipse at 80% 85%, rgba(0,0,0,.10), transparent 50%)",sz:"auto"},concrete:{img:"radial-gradient(circle, rgba(0,0,0,.32) 0 2px, transparent 3px), linear-gradient(0deg, rgba(0,0,0,.14) 0 1px, transparent 1px), repeating-linear-gradient(90deg, rgba(255,255,255,.04) 0 3px, transparent 3px 13px)",sz:"120px 60px, 100% 60px, auto"},strata:{img:"repeating-linear-gradient(0deg, rgba(0,0,0,.12) 0 3px, transparent 3px 11px, rgba(255,255,255,.08) 11px 16px, transparent 16px 31px)",sz:"auto"},onyx:{img:"linear-gradient(115deg, transparent 0 38%, rgba(255,255,255,.28) 41%, transparent 45% 66%, rgba(120,70,20,.2) 70%, transparent 74%), linear-gradient(65deg, transparent 0 55%, rgba(255,255,255,.2) 57%, transparent 60%)",sz:"auto"},veins:{img:"linear-gradient(120deg, transparent 0 30%, rgba(255,255,255,.24) 32%, transparent 34% 60%, rgba(255,255,255,.13) 61%, transparent 63%), linear-gradient(40deg, transparent 0 70%, rgba(255,255,255,.16) 71%, transparent 73%)",sz:"auto"},darkveins:{img:"linear-gradient(120deg, transparent 0 30%, rgba(90,80,70,.28) 32%, transparent 34% 60%, rgba(120,100,80,.18) 61%, transparent 63%), linear-gradient(40deg, transparent 0 70%, rgba(90,80,70,.2) 71%, transparent 73%)",sz:"auto"},fabric:{img:"repeating-linear-gradient(45deg, rgba(255,255,255,.07) 0 2px, transparent 2px 5px), repeating-linear-gradient(-45deg, rgba(0,0,0,.07) 0 2px, transparent 2px 5px)",sz:"auto"},boucle:{img:"radial-gradient(circle, rgba(255,255,255,.4) 0 1px, transparent 1.5px), radial-gradient(circle, rgba(0,0,0,.14) 0 1px, transparent 1.5px)",sz:"5px 5px, 7px 7px"},leather:{img:"radial-gradient(ellipse at 30% 25%, rgba(255,255,255,.18), transparent 60%)",sz:"auto"},metal:{img:"linear-gradient(100deg, rgba(255,255,255,0) 0 30%, rgba(255,255,255,.2) 45%, rgba(255,255,255,0) 60%), repeating-linear-gradient(0deg, rgba(255,255,255,.04) 0 1px, transparent 1px 3px)",sz:"auto"},water:{img:"repeating-linear-gradient(0deg, rgba(255,255,255,.10) 0 1px, transparent 1px 14px), linear-gradient(135deg, rgba(255,255,255,.12), transparent 60%)",sz:"auto"},grass:{img:"radial-gradient(circle, rgba(255,255,255,.12) 0 2px, transparent 3px), radial-gradient(circle, rgba(0,0,0,.2) 0 3px, transparent 4px)",sz:"11px 11px, 17px 17px"},lattice:{img:"radial-gradient(circle, rgba(20,10,5,.6) 0 4px, transparent 5px)",sz:"18px 18px"},art:{img:"radial-gradient(circle at 38% 46%, rgba(26,26,28,.9) 0 17%, transparent 18%), linear-gradient(90deg, transparent 0 64%, rgba(170,80,50,.75) 64% 71%, transparent 71%), linear-gradient(0deg, transparent 0 18%, rgba(26,26,28,.5) 18% 19%, transparent 19%)",sz:"auto"},glass:{img:"linear-gradient(135deg, rgba(255,255,255,.30), rgba(255,255,255,0) 45%, rgba(255,255,255,.12) 70%, rgba(255,255,255,0))",sz:"auto"}},rt={floor:[{id:"oak",name:"Smoked oak",finish:"Wide plank, hand-oiled",note:"Warm and quiet underfoot; deepens as the light lowers.",hex:"#6E5039",tex:"planks"},{id:"trav",name:"Travertine",finish:"Honed, vein-cut",note:"A porous stone that holds the colour of the hour.",hex:"#CBB699",tex:"stone"},{id:"terr",name:"Terrazzo",finish:"Poured, cream aggregate",note:"Seamless and cool; its flecks catch low sun.",hex:"#D6D0C4",tex:"terrazzo"},{id:"bas",name:"Basalt",finish:"Flamed, large format",note:"Volcanic and absorbent; makes every light feel deliberate.",hex:"#3B3C3E",tex:"tiles"}],walls:[{id:"lime",name:"Lime plaster",finish:"Hand-troweled",note:"Breathes and diffuses; the softest bounce light there is.",hex:"#E4DDD1",tex:"plaster"},{id:"conc",name:"Board concrete",finish:"Fair-faced",note:"Raw mass that keeps the memory of its formwork.",hex:"#9B9892",tex:"concrete"},{id:"waln",name:"Walnut fluting",finish:"Rift-sawn, matte",note:"A vertical rhythm that turns grazing light into texture.",hex:"#5D3F2C",tex:"fluted"},{id:"earth",name:"Rammed earth",finish:"Stratified, sealed",note:"Layered site soil with a horizon line in every wall.",hex:"#B07A57",tex:"strata"},{id:"onyx",name:"Honey onyx",finish:"Book-matched, backlit",note:"Translucent stone that glows once the lamps are on.",hex:"#E6CB98",tex:"onyx",glow:!0}],joinery:[{id:"ash",name:"Bleached ash",finish:"Open grain, white oil",note:"Light and Nordic; lets the room recede.",hex:"#C8AE88",tex:"wood"},{id:"wal",name:"Walnut",finish:"Satin lacquer",note:"Deep and figured, at its best under lamplight.",hex:"#5A3A26",tex:"wood"},{id:"ebon",name:"Ebonised oak",finish:"Iron-stained",note:"Near-black timber that frames everything around it.",hex:"#2B2724",tex:"wood"},{id:"bronze",name:"Anodised bronze",finish:"Brushed metal",note:"A soft metallic edge that warms with the sun.",hex:"#8C6B47",tex:"metal"}],stone:[{id:"calac",name:"Calacatta",finish:"Polished, bold vein",note:"Bright white marble that pushes light back into the room.",hex:"#E9E4DC",tex:"darkveins"},{id:"nero",name:"Nero Marquina",finish:"Honed",note:"Black marble with white lightning veins.",hex:"#222225",tex:"veins"},{id:"verde",name:"Verde Alpi",finish:"Leathered",note:"Deep green serpentine, cool to the touch.",hex:"#3C5A4B",tex:"veins"},{id:"travs",name:"Travertine",finish:"Filled, honed",note:"Warm and quiet; ages gracefully at the edges.",hex:"#CDB89B",tex:"stone"}],textile:[{id:"boucle",name:"Bouclé",finish:"Wool loop",note:"Soft and sculptural; reads like a cloud in daylight.",hex:"#EBE5DA",tex:"boucle"},{id:"cognac",name:"Cognac leather",finish:"Aniline",note:"Develops a patina where it is used most.",hex:"#8A4A27",tex:"leather"},{id:"sage",name:"Sage velvet",finish:"Cotton pile",note:"Shifts between silver and moss as you move.",hex:"#7C8B72",tex:"fabric"},{id:"ink",name:"Ink linen",finish:"Washed, heavy",note:"A deep blue that turns almost black at night.",hex:"#2D3442",tex:"fabric"},{id:"rust",name:"Rust mohair",finish:"Brushed pile",note:"Glows like embers under warm light.",hex:"#A5532F",tex:"fabric"}]},he=[{id:"floor",label:"Floor"},{id:"walls",label:"Walls"},{id:"joinery",label:"Joinery"},{id:"stone",label:"Stone"},{id:"textile",label:"Textile"}];function R(n,e){for(var t=rt[n],r=0;r<t.length;r++)if(t[r].id===e)return t[r];return t[0]}var de=[{id:"dawn",name:"Dawn",time:"06:10",k:3600,i:.62,amb:[.42,.4,.5],skew:-26,shaft:.36,lamps:!1,desc:"Cool violet ambient, a first blush of warm sun.",sky:"linear-gradient(180deg,#27304A 0%,#6C5C7E 42%,#E3A58A 78%,#F6D3AE 100%)",stage:"radial-gradient(120% 90% at 50% 0%, #3A3346 0%, #17151B 60%, #0C0D0E 100%)"},{id:"noon",name:"Noon",time:"12:30",k:5600,i:.95,amb:[.5,.52,.56],skew:4,shaft:.5,lamps:!1,desc:"High, neutral light. Materials read true.",sky:"linear-gradient(180deg,#4F7FB8 0%,#86B2DD 55%,#D4E6F3 100%)",stage:"radial-gradient(120% 90% at 50% 0%, #34424F 0%, #161A1E 60%, #0C0D0E 100%)"},{id:"golden",name:"Golden",time:"18:40",k:2900,i:.88,amb:[.4,.31,.27],skew:30,shaft:.58,lamps:!1,desc:"Long amber rays rake across the floor.",sky:"linear-gradient(180deg,#3A2F4A 0%,#C8644A 45%,#F3B25E 75%,#F9DC9A 100%)",stage:"radial-gradient(120% 90% at 50% 0%, #4A3326 0%, #1A1411 60%, #0C0D0E 100%)"},{id:"night",name:"Night",time:"22:15",k:2700,i:.22,amb:[.14,.16,.26],skew:0,shaft:0,lamps:!0,desc:"Moonlit glass, lamps and backlit stone.",sky:"radial-gradient(circle at 72% 30%, #F4F1E4 0 4%, rgba(244,241,228,.18) 5%, transparent 14%), linear-gradient(180deg,#05070F 0%,#0D1530 60%,#1C2850 100%)",stage:"radial-gradient(120% 90% at 50% 0%, #161C30 0%, #0D0F16 60%, #0A0B0D 100%)"},{id:"aurora",name:"Aurora",time:"01:30",k:6800,i:.28,amb:[.14,.26,.26],skew:-10,shaft:.18,lamps:!0,desc:"A northern sky pours green into the room.",sky:"linear-gradient(170deg,#040812 0%,#0B2A2A 30%,#1F6B55 55%,#7A4F9A 80%,#1A1030 100%)",stage:"radial-gradient(120% 90% at 50% 0%, #10302B 0%, #0E1418 60%, #0A0B0D 100%)"}];function Ze(n){for(var e=0;e<de.length;e++)if(de[e].id===n)return de[e];return de[2]}var Ce={living:{label:"Living",title:"The Gathering Room",desc:"Low, wide and turned to the light — a room that changes its mood rather than its furniture.",win:{x:190,y:230,w:420,h:260},boxes:[{x:-60,z:20,w:560,d:360,h:3,m:"rug"},{x:-375,z:20,w:130,d:340,h:40,m:"textile"},{x:-428,z:20,w:28,d:340,h:84,m:"textile"},{x:-370,z:-165,w:140,d:30,h:58,m:"textile"},{x:-370,z:205,w:140,d:30,h:58,m:"textile"},{x:-365,z:-60,w:110,d:150,h:12,yb:40,m:"textile"},{x:-365,z:100,w:110,d:150,h:12,yb:40,m:"textile"},{x:-120,z:30,w:200,d:110,h:30,yb:3,m:"stone"},{x:190,z:-292,w:380,d:52,h:56,m:"joinery"},{x:190,z:-292,w:384,d:56,h:5,yb:56,m:"stone"},{gx:180,gz:150,ry:-35,x:0,z:0,w:86,d:84,h:34,m:"textile"},{gx:180,gz:150,ry:-35,x:0,z:-36,w:86,d:16,h:74,m:"textile"},{x:330,z:-140,w:56,d:56,h:96,m:"plinth"},{gx:330,gz:-140,ry:45,x:0,z:0,w:30,d:30,h:30,yb:96,m:"joinery"},{x:-300,z:-260,w:5,d:5,h:160,m:"metal"},{x:-300,z:-260,w:52,d:52,h:44,yb:150,m:"lampshade",emit:!0},{x:-446,z:20,w:6,d:220,h:140,yb:150,m:"art"}]},bedroom:{label:"Bedroom",title:"The Night Room",desc:"A calm envelope for sleep: deep textiles, soft pools of light, one window for waking.",win:{x:-250,y:230,w:270,h:280},boxes:[{x:110,z:-60,w:500,d:400,h:3,m:"rug"},{x:110,z:-312,w:360,d:16,h:150,m:"joinery"},{x:110,z:-170,w:300,d:270,h:24,m:"joinery"},{x:110,z:-175,w:284,d:250,h:28,yb:24,m:"bedding"},{x:110,z:-92,w:292,d:84,h:5,yb:52,m:"textile"},{x:50,z:-275,w:110,d:34,h:22,yb:52,m:"bedding"},{x:170,z:-275,w:110,d:34,h:22,yb:52,m:"bedding"},{x:-80,z:-282,w:56,d:50,h:46,m:"stone"},{x:300,z:-282,w:56,d:50,h:46,m:"stone"},{x:-80,z:-272,w:2,d:2,h:240,yb:180,m:"metal"},{x:300,z:-272,w:2,d:2,h:240,yb:180,m:"metal"},{x:-80,z:-272,w:30,d:30,h:34,yb:150,m:"lampshade",emit:!0},{x:300,z:-272,w:30,d:30,h:34,yb:150,m:"lampshade",emit:!0},{x:110,z:20,w:240,d:52,h:40,m:"textile"},{x:-428,z:110,w:44,d:320,h:380,m:"joinery"},{gx:-250,gz:170,ry:30,x:0,z:0,w:80,d:80,h:36,m:"textile"},{gx:-250,gz:170,ry:30,x:0,z:-34,w:80,d:14,h:82,m:"textile"}]},kitchen:{label:"Kitchen",title:"The Hearth Kitchen",desc:"A stone island at the centre and a ribbon of glass at eye level — cooking as a performance of light.",win:{x:20,y:150,w:620,h:90},boxes:[{x:0,z:-290,w:760,d:60,h:88,m:"joinery"},{x:0,z:-288,w:764,d:64,h:5,yb:88,m:"stone"},{x:0,z:-305,w:760,d:30,h:6,yb:215,m:"joinery"},{x:-418,z:-60,w:64,d:440,h:380,m:"joinery"},{x:60,z:60,w:400,d:120,h:86,m:"joinery"},{x:60,z:60,w:440,d:150,h:7,yb:86,m:"stone"},{x:276,z:60,w:8,d:150,h:86,m:"stone"},{x:-60,z:168,w:44,d:44,h:8,yb:66,m:"textile"},{x:-60,z:168,w:5,d:5,h:66,m:"metal"},{x:60,z:168,w:44,d:44,h:8,yb:66,m:"textile"},{x:60,z:168,w:5,d:5,h:66,m:"metal"},{x:180,z:168,w:44,d:44,h:8,yb:66,m:"textile"},{x:180,z:168,w:5,d:5,h:66,m:"metal"},{x:-90,z:60,w:2,d:2,h:200,yb:220,m:"metal"},{x:-90,z:60,w:44,d:44,h:28,yb:192,m:"lampshade",emit:!0},{x:210,z:60,w:2,d:2,h:200,yb:220,m:"metal"},{x:210,z:60,w:44,d:44,h:28,yb:192,m:"lampshade",emit:!0},{x:60,z:60,w:150,d:70,h:34,yb:262,m:"metal"},{x:-250,z:-292,w:30,d:30,h:44,yb:93,m:"#7A4A32",tex:"leather"},{x:-205,z:-292,w:22,d:22,h:28,yb:93,m:"#D8D0C2",tex:"plaster"}]}},Sn=["living","bedroom","kitchen"],D="glass",pe=[{name:"Strata House",place:"Atacama Desert, Chile",coords:"23.8° S  68.2° W",year:"Concept 2034",climate:"Hyper-arid · high sun",program:"Residence + observatory",levels:"3",strategy:"Shade plates, thermal mass",concept:"Four plates of compressed site earth slide past one another, each shift opening a terrace to a different horizon. Glass is held deep in the shade of the plates above.",materials:[["Rammed earth","#B07A57"],["Smoked glass","#3B4A50"],["Travertine","#CDB89B"]],ground:"radial-gradient(90% 80% at 50% 70%, #3A281C 0%, #17120E 70%)",scale:1,lift:150,preset:{room:"living",mats:{floor:"trav",walls:"earth",joinery:"ash",stone:"travs",textile:"rust"},scene:"golden"},boxes:[{x:0,z:0,w:820,d:600,h:10,yb:-10,m:"#B98A62",tex:"grass"},{x:-40,z:20,w:420,d:260,h:90,m:"#A8714F",tex:"strata"},{x:60,z:-10,w:380,d:220,h:80,yb:90,m:D},{x:60,z:-20,w:500,d:290,h:14,yb:170,m:"#C99A74",tex:"strata"},{x:-60,z:30,w:300,d:200,h:80,yb:184,m:"#A8714F",tex:"strata"},{x:180,z:10,w:160,d:180,h:80,yb:184,m:D},{x:-10,z:10,w:440,d:270,h:12,yb:264,m:"#C99A74",tex:"strata"},{x:-260,z:210,w:150,d:84,h:4,m:"#3D6F86",tex:"water"}]},{name:"Tidal Pavilion",place:"Lofoten, Norway",coords:"68.2° N  13.6° E",year:"Concept 2036",climate:"Subarctic · polar night",program:"Single-room retreat",levels:"1",strategy:"Floating deck, deep roof",concept:"A single glazed room on a floating deck that rises and falls with the tide. The roof reaches far past the glass to frame the fjord and hold back the weather.",materials:[["Larch decking","#8A7258"],["Low-iron glass","#9FB8C2"],["Lime plaster","#E4DDD1"]],ground:"radial-gradient(90% 80% at 50% 70%, #142A36 0%, #0B1218 70%)",scale:1,lift:90,preset:{room:"bedroom",mats:{floor:"oak",walls:"lime",joinery:"ash",stone:"calac",textile:"ink"},scene:"aurora"},boxes:[{x:0,z:0,w:900,d:640,h:6,yb:-6,m:"#1D3A4A",tex:"water"},{x:0,z:-80,w:520,d:30,h:20,m:"#2A2B2D"},{x:0,z:80,w:520,d:30,h:20,m:"#2A2B2D"},{x:0,z:0,w:580,d:220,h:8,yb:20,m:"#8A7258",tex:"wood"},{x:-380,z:30,w:200,d:40,h:6,yb:14,m:"#8A7258",tex:"wood"},{x:40,z:0,w:400,d:150,h:110,yb:28,m:D},{x:-130,z:0,w:60,d:150,h:110,yb:28,m:"#D8D2C6",tex:"plaster"},{x:-270,z:-100,w:5,d:5,h:110,yb:28,m:"#E5E0D6"},{x:270,z:-100,w:5,d:5,h:110,yb:28,m:"#E5E0D6"},{x:-270,z:100,w:5,d:5,h:110,yb:28,m:"#E5E0D6"},{x:270,z:100,w:5,d:5,h:110,yb:28,m:"#E5E0D6"},{x:0,z:0,w:620,d:250,h:10,yb:138,m:"#E5E0D6",tex:"plaster"}]},{name:"Canopy Tower",place:"Singapore",coords:"1.3° N  103.8° E",year:"Concept 2040",climate:"Tropical · monsoon",program:"Vertical garden residence",levels:"6",strategy:"Rotating terraces, cross-breeze",concept:"Every floor turns a few degrees from the one below, so each garden terrace catches rain and shade from the terrace above. A residence that grows greener with height.",materials:[["White concrete","#E6E1D8"],["Planted terraces","#4E6B3D"],["Bronze screens","#8C6B47"]],ground:"radial-gradient(90% 80% at 50% 70%, #1E2A20 0%, #0E120F 70%)",scale:.62,lift:330,preset:{room:"kitchen",mats:{floor:"terr",walls:"conc",joinery:"bronze",stone:"verde",textile:"sage"},scene:"noon"},boxes:function(){for(var n=[{x:0,z:0,w:560,d:560,h:10,yb:-10,m:"#CFC8BB",tex:"tiles"},{x:0,z:0,w:70,d:70,h:540,m:"#E6E1D8",tex:"concrete"}],e=0;e<6;e++){var t=e*14;n.push({gx:0,gz:0,ry:t,x:-10,z:-10,w:250,d:170,h:74,yb:e*86,m:D}),n.push({gx:0,gz:0,ry:t,x:0,z:0,w:320,d:230,h:12,yb:e*86+74,m:"#ECE7DE",tex:"plaster"}),n.push({gx:0,gz:0,ry:t,x:110,z:80,w:90,d:60,h:22,yb:e*86+86,m:"#4E6B3D",tex:"grass"})}return n}()},{name:"Monolith Retreat",place:"Hokkaido, Japan",coords:"43.1° N  142.6° E",year:"Concept 2032",climate:"Snow country",program:"Winter house + bath",levels:"2",strategy:"Super-insulated mass, roof wells",concept:"Two basalt volumes split by a single glazed seam. Daylight enters only through that seam and through wells cut in the roof, so snowlight becomes the main event.",materials:[["Basalt","#2C2D30"],["Charred cedar","#3A2E26"],["Bouclé wool","#EBE5DA"]],ground:"radial-gradient(90% 80% at 50% 70%, #2A2E33 0%, #111317 70%)",scale:1,lift:110,preset:{room:"bedroom",mats:{floor:"bas",walls:"conc",joinery:"ebon",stone:"nero",textile:"boucle"},scene:"dawn"},boxes:[{x:0,z:0,w:780,d:580,h:10,yb:-10,m:"#E8ECEF",tex:"plaster"},{x:-110,z:0,w:260,d:300,h:200,m:"#2C2D30",tex:"concrete",top:"#DFE5EA"},{x:150,z:0,w:200,d:300,h:200,m:"#2C2D30",tex:"concrete",top:"#DFE5EA"},{x:35,z:0,w:30,d:300,h:196,m:D},{x:-150,z:-60,w:56,d:56,h:4,yb:200,m:D},{x:-60,z:70,w:40,d:40,h:4,yb:200,m:D},{x:180,z:40,w:50,d:50,h:4,yb:200,m:D},{x:35,z:240,w:30,d:180,h:4,m:"#6B5A48",tex:"wood"}]},{name:"Bridge House",place:"Dolomites, Italy",coords:"46.4° N  11.8° E",year:"Concept 2038",climate:"Alpine · high winds",program:"Residence across a ravine",levels:"1",strategy:"Span structure, triple glazing",concept:"A glazed tube spans the gap between two outcrops, its long sides opening onto the ravine. Living spaces sit mid-span, exactly where the view is widest.",materials:[["Walnut","#5A3A26"],["Board concrete","#9B9892"],["Calacatta","#E9E4DC"]],ground:"radial-gradient(90% 80% at 50% 70%, #1E2420 0%, #0E1110 70%)",scale:.9,lift:120,preset:{room:"living",mats:{floor:"oak",walls:"waln",joinery:"wal",stone:"calac",textile:"cognac"},scene:"night"},boxes:[{x:0,z:0,w:880,d:440,h:10,yb:-80,m:"#4A5A44",tex:"grass"},{x:-300,z:0,w:220,d:320,h:240,yb:-70,m:"#7D7A75",tex:"stone"},{x:300,z:20,w:220,d:300,h:240,yb:-70,m:"#7D7A75",tex:"stone"},{x:0,z:0,w:660,d:110,h:14,yb:170,m:"#9B9892",tex:"concrete"},{x:0,z:0,w:600,d:100,h:72,yb:184,m:D},{x:-316,z:0,w:28,d:110,h:72,yb:184,m:"#9B9892",tex:"concrete"},{x:316,z:0,w:28,d:110,h:72,yb:184,m:"#9B9892",tex:"concrete"},{x:0,z:0,w:660,d:120,h:12,yb:256,m:"#9B9892",tex:"concrete"},{x:120,z:95,w:180,d:70,h:6,yb:170,m:"#5A3A26",tex:"wood"}]},{name:"Lattice Villa",place:"Marrakech, Morocco",coords:"31.6° N  8.0° W",year:"Concept 2033",climate:"Semi-arid · hot days",program:"Courtyard family house",levels:"2",strategy:"Wind tower, courtyard pool",concept:"Four wings gather around a shallow pool. A perforated tower draws hot air up and out, while its screen casts a moving pattern across the courtyard all day.",materials:[["Tadelakt plaster","#C0744F"],["Honey onyx","#E6CB98"],["Anodised bronze","#8C6B47"]],ground:"radial-gradient(90% 80% at 50% 70%, #3A2618 0%, #17110C 70%)",scale:1,lift:110,preset:{room:"kitchen",mats:{floor:"terr",walls:"onyx",joinery:"bronze",stone:"travs",textile:"rust"},scene:"night"},boxes:[{x:0,z:0,w:760,d:620,h:10,yb:-10,m:"#D9B48C",tex:"plaster"},{x:0,z:0,w:190,d:120,h:4,m:"#3E7D8F",tex:"water"},{x:0,z:-180,w:480,d:100,h:120,m:"#C0744F",tex:"plaster",top:"#E2C6A4"},{x:0,z:180,w:480,d:100,h:80,m:"#C0744F",tex:"plaster",top:"#E2C6A4"},{x:210,z:0,w:60,d:260,h:120,m:"#C0744F",tex:"plaster",top:"#E2C6A4"},{x:-210,z:0,w:60,d:260,h:120,m:"#C0744F",tex:"plaster",top:"#E2C6A4"},{x:-200,z:-180,w:90,d:90,h:240,m:"#B86A46",tex:"lattice",top:"#E2C6A4"},{x:110,z:-110,w:24,d:24,h:6,m:"#4E6B3D",tex:"grass"},{x:-110,z:110,w:24,d:24,h:6,m:"#4E6B3D",tex:"grass"}]}],mi=[{x:0,z:0,w:900,d:660,h:12,yb:-12,m:"#6B4F37",tex:"tiles"},{x:-230,z:210,w:360,d:150,h:3,m:"#2F5566",tex:"water"},{x:40,z:-20,w:400,d:260,h:96,m:D},{x:-150,z:-40,w:90,d:200,h:96,m:"#D7D0C4",tex:"plaster"},{x:80,z:-30,w:580,d:330,h:14,yb:96,m:"#E8E3DA",tex:"plaster"},{x:150,z:-40,w:330,d:240,h:96,yb:110,m:D},{x:-100,z:-60,w:130,d:210,h:96,yb:110,m:"#B07A57",tex:"strata"},{x:-30,z:10,w:540,d:300,h:14,yb:206,m:"#E8E3DA",tex:"plaster"},{x:-60,z:20,w:300,d:200,h:90,yb:220,m:D},{x:-80,z:30,w:410,d:260,h:12,yb:310,m:"#E8E3DA",tex:"plaster"},{x:360,z:125,w:4,d:4,h:96,yb:110,m:"#E8E3DA"},{x:300,z:150,w:5,d:5,h:30,m:"#E8A64F"}];function Mt(n,e,t){for(var r=n.yb||0,s=-(r+n.h/2),i=n.w,a=n.h,o=n.d,c="translate3d("+(n.gx||0)+"px,0px,"+(n.gz||0)+"px) rotateY("+(n.ry||0)+"deg) translate3d("+n.x+"px,"+s+"px,"+n.z+"px) ",l=[["top",i,o,"translate3d(0px,"+-a/2+"px,0px) rotateX(90deg) translate("+-i/2+"px,"+-o/2+"px)",1],["front",i,a,"translate3d(0px,0px,"+o/2+"px) translate("+-i/2+"px,"+-a/2+"px)",.8],["back",i,a,"translate3d(0px,0px,"+-o/2+"px) rotateY(180deg) translate("+-i/2+"px,"+-a/2+"px)",.5],["right",o,a,"translate3d("+i/2+"px,0px,0px) rotateY(90deg) translate("+-o/2+"px,"+-a/2+"px)",.62],["left",o,a,"translate3d("+-i/2+"px,0px,0px) rotateY(-90deg) translate("+-o/2+"px,"+-a/2+"px)",.72]],u=0;u<l.length;u++){var p=l[u],f=e(n,p[0],p[4]);t.push({w:p[1],h:p[2],t:c+p[3],c:f.c,img:f.img,sz:f.sz,glow:f.glow})}}function Cn(n){return function(e,t,r){if(e.emit&&n.lamps)return{c:J(t==="top"?[255,238,210]:[255,212,158]),img:"none",sz:"auto",glow:"0 0 46px 14px rgba(255,186,110,.42)"};if(t==="top"&&e.top){var s=e.top==="cut"?[226,221,212]:K(e.top);return{c:J(n.shade(s,.95)),img:"none",sz:"auto",glow:"none"}}if(t!=="top"&&e.sides)return{c:J(n.shade(K(e.sides),r)),img:"none",sz:"auto",glow:"none"};if(e.m==="glass")return{c:n.glass,img:ge.glass.img,sz:"auto",glow:"inset 0 0 0 1px rgba(255,255,255,.3)"};var i=n.resolve(e),a=n.shade(i.c,r),o="none";i.glow&&n.lamps&&(a=ze(a,[255,206,140],.55),o="inset 0 0 70px rgba(255,200,120,.35)");var c=ge[i.tex]||ge.none;return{c:J(a),img:c.img,sz:c.sz,glow:o}}}function gi(n){return{c:K(n.m),tex:n.tex||"none"}}let bi=class extends ui{constructor(e){super(e),this.state={room:"living",mats:{floor:"oak",walls:"lime",joinery:"wal",stone:"calac",textile:"boucle"},slot:"floor",scene:"golden",intensity:.88,kelvin:2900,lamps:!1,yaw:24,pitch:-20,view:"eye",fade:!1,dragging:!1,project:0,saved:[],nextNum:1,savedMsg:"",tx:0,ty:0,vw:1440,stageW:1e3,stageH:640,menuOpen:!1,vName:"",vEmail:"",vDay:"Friday",vTime:"18:40 · Golden",sent:!1,vErr:""},this._raf=null,this._ro=null,this._drag=null,this._memo={};var t=this;this.setStage=function(r){t._ro&&(t._ro.disconnect(),t._ro=null),r&&typeof ResizeObserver<"u"&&(t._ro=new ResizeObserver(function(s){var i=s[0].contentRect;(Math.abs(i.width-t.state.stageW)>4||Math.abs(i.height-t.state.stageH)>4)&&t.setState({stageW:i.width,stageH:i.height})}),t._ro.observe(r))},this.onResize=function(){t.setState({vw:window.innerWidth})}}componentDidMount(){typeof window<"u"&&(window.addEventListener("resize",this.onResize),this.onResize())}componentWillUnmount(){typeof window<"u"&&window.removeEventListener("resize",this.onResize),this._ro&&this._ro.disconnect(),this._raf&&cancelAnimationFrame(this._raf)}memo(e,t,r){var s=this._memo[e];if(s&&s.k===t)return s.v;var i=r();return this._memo[e]={k:t,v:i},i}lightCtx(e){var t=Ze(e.scene),r=Ot(e.kelvin),s=e.intensity,i=[r[0]/255*s*.8,r[1]/255*s*.8,r[2]/255*s*.8],a=.5+.6*s,o=[t.amb[0]*a,t.amb[1]*a,t.amb[2]*a];return e.lamps&&(o=[o[0]+.17,o[1]+.11,o[2]+.04]),{sc:t,L:i,amb:o,shade:Nt(i,o,.92),lamps:e.lamps,I:s,kc:r}}resolver(e){var t=e.mats;return function(r){var s=r.m;if(s.charAt(0)==="#")return{c:K(s),tex:r.tex||"none"};if(rt[s]){var i=R(s,t[s]);return{c:K(i.hex),tex:i.tex,glow:i.glow}}var a=K(R("textile",t.textile).hex);return s==="rug"?{c:ze(a,An,.45),tex:"fabric"}:s==="bedding"?{c:ze(a,[242,238,230],.78),tex:"fabric"}:s==="metal"?{c:[46,44,42],tex:"metal"}:s==="plinth"?{c:[218,212,202],tex:"plaster"}:s==="lampshade"?{c:[226,214,194],tex:"fabric"}:s==="art"?{c:[214,204,186],tex:"art"}:{c:An,tex:"none"}}}roomFaces(e){for(var t=this.lightCtx(e),r=t.sc,s=Ce[e.room],i=[],a={shade:t.shade,lamps:t.lamps,resolve:this.resolver(e),glass:"rgba(180,200,210,.3)"},o=Cn(a),c=[{x:-12,z:-12,w:924,d:664,h:18,yb:-18,m:"floor",sides:"#1C1D1F"},{x:-12,z:-332,w:924,d:24,h:420,m:"walls",top:"cut"},{x:-462,z:-12,w:24,d:664,h:420,m:"walls",top:"cut"}],l=0;l<c.length;l++)Mt(c[l],o,i);var u=s.win,p=K(R("joinery",e.mats.joinery).hex),f=J(t.shade(p,.85)),g=r.id==="night"||r.id==="aurora"?.35:.18+.25*t.I,_=r.id==="noon"?"rgba(170,205,240,"+g.toFixed(2)+")":r.id==="dawn"?"rgba(240,170,150,"+g.toFixed(2)+")":r.id==="golden"?"rgba(255,170,90,"+g.toFixed(2)+")":r.id==="aurora"?"rgba(60,200,150,"+g.toFixed(2)+")":"rgba(80,110,190,"+g.toFixed(2)+")";i.push({w:u.w,h:u.h,t:"translate3d("+u.x+"px,"+-u.y+"px,-319px) translate("+-u.w/2+"px,"+-u.h/2+"px)",c:"#000",img:"linear-gradient(90deg, transparent 0 calc(33.33% - 2px), "+f+" calc(33.33% - 2px) calc(33.33% + 2px), transparent calc(33.33% + 2px) calc(66.66% - 2px), "+f+" calc(66.66% - 2px) calc(66.66% + 2px), transparent calc(66.66% + 2px)), "+r.sky,sz:"auto",glow:"inset 0 0 0 7px "+f+", 0 0 90px 16px "+_});for(var T=0;T<s.boxes.length;T++)Mt(s.boxes[T],o,i);if(r.shaft>0){var P=Math.min(.75,r.shaft*(t.I/r.i)).toFixed(3),b=t.kc;r.id==="aurora"&&(b=[90,230,170]),i.push({w:u.w,h:460,t:"translate3d("+u.x+"px,-4.5px,-90px) rotateX(90deg) skewX("+r.skew+"deg) translate("+-u.w/2+"px,-230px)",c:"transparent",img:"linear-gradient(180deg, "+J(b,P)+" 0%, "+J(b,0)+" 100%)",sz:"auto",glow:"none"})}if(e.lamps)for(var y=0;y<s.boxes.length;y++){var x=s.boxes[y];if(x.emit){var L=(x.gx||0)+x.x,B=(x.gz||0)+x.z;i.push({w:440,h:440,t:"translate3d("+L+"px,-5px,"+B+"px) rotateX(90deg) translate(-220px,-220px)",c:"transparent",img:"radial-gradient(circle, rgba(255,186,110,.34) 0%, rgba(255,186,110,0) 62%)",sz:"auto",glow:"none"}),B<-200&&i.push({w:360,h:360,t:"translate3d("+L+"px,"+(-(x.yb||0)-40)+"px,-318px) translate(-180px,-180px)",c:"transparent",img:"radial-gradient(circle, rgba(255,190,120,.28) 0%, rgba(255,190,120,0) 62%)",sz:"auto",glow:"none"})}}return i}staticFaces(e,t,r,s,i){for(var a=Ot(r),o=[a[0]/255*s,a[1]/255*s,a[2]/255*s],c={shade:Nt(o,i,.95),lamps:!1,resolve:gi,glass:t},l=Cn(c),u=[],p=0;p<e.length;p++)Mt(e[p],l,u);return u}setRoom(e){var t=this;e!==this.state.room&&(this.setState({fade:!0}),setTimeout(function(){t.setState({room:e,fade:!1})},320))}pickScene(e){var t=Ze(e);this.setState({scene:e,intensity:t.i,kelvin:t.k,lamps:t.lamps})}applyPreset(e){var t=Ze(e.scene),r=this;this.setState({fade:!0}),setTimeout(function(){r.setState({room:e.room,mats:Object.assign({},e.mats),scene:e.scene,intensity:t.i,kelvin:t.k,lamps:t.lamps,fade:!1})},320)}renderVals(){for(var e=this,t=this.state,r=this.props.accent??"#C8FF4D",s=this.lightCtx(t),i=s.sc,a=Ce[t.room],o=t.vw>=1e3?.5:t.vw>=640?.42:.3,c=this.memo("hero","h",function(){return e.staticFaces(mi,"rgba(255,198,135,.46)",3300,.85,[.36,.33,.34])}),l="scale3d("+o+","+o+","+o+") rotateX("+(-20-t.ty*12).toFixed(2)+"deg) rotateY("+(t.tx*28).toFixed(2)+"deg)",u=function(d){var h=d.currentTarget.getBoundingClientRect(),v=(d.clientX-h.left)/h.width-.5,w=(d.clientY-h.top)/h.height-.5;e._raf||(e._raf=requestAnimationFrame(function(){e._raf=null,(Math.abs(v-e.state.tx)>.01||Math.abs(w-e.state.ty)>.01)&&e.setState({tx:v,ty:w})}))},p=[],f=0;f<2;f++)pe.forEach(function(d){p.push({name:d.name,place:d.place})});var g=pe[t.project],_=pe.map(function(d,h){var v=h===t.project;return{num:"0"+(h+1),name:d.name,place:d.place,pressed:v,bg:v?"#1E1A15":"transparent",fg:v?"#F4EFE6":"#1E1A15",pad:16,pick:function(){e.setState({project:h})}}}),T=Math.max(.34,Math.min(.66,t.vw/2e3))*g.scale,P=this.memo("proj",t.project,function(){return e.staticFaces(g.boxes,"rgba(160,190,205,.34)",5200,.78,[.42,.43,.47])}),b={num:"0"+(t.project+1),name:g.name,place:g.place,coords:g.coords,year:g.year,climate:g.climate,program:g.program,levels:g.levels,strategy:g.strategy,concept:g.concept,ground:g.ground,roomLabel:Ce[g.preset.room].label.toLowerCase(),alt:"Rotating massing model of "+g.name,materials:g.materials.map(function(d){return{name:d[0],c:d[1]}})},y="scale3d("+T.toFixed(3)+","+T.toFixed(3)+","+T.toFixed(3)+") rotateX(-24deg)",x="translate3d(0px,"+g.lift+"px,0px)",L=Sn.map(function(d,h){var v=Ce[d],w=.2,S=d===t.room,G=[{l:0,t:0,w:924*w,h:24*w,bg:"#1E1A15",bd:"#1E1A15",r:"0"},{l:0,t:0,w:24*w,h:664*w,bg:"#1E1A15",bd:"#1E1A15",r:"0"},{l:(v.win.x-v.win.w/2+474)*w,t:0,w:v.win.w*w,h:24*w,bg:"#8FB4D9",bd:"#0C0D0E",r:"0"}];return v.boxes.forEach(function(I){if(!(I.w<8&&I.d<8)&&!((I.yb||0)>140&&!I.emit)){var Pt=(I.gx||0)+I.x,Fe=(I.gz||0)+I.z;G.push({l:(Pt-I.w/2+474)*w,t:(Fe-I.d/2+344)*w,w:I.w*w,h:I.d*w,bg:I.emit?r:"transparent",bd:I.emit?"#1E1A15":"rgba(30,26,21,.6)",r:I.emit?"50%":"0"})}}),G.forEach(function(I){I.l=I.l.toFixed(1),I.t=I.t.toFixed(1),I.w=Math.max(2,I.w).toFixed(1),I.h=Math.max(2,I.h).toFixed(1)}),{num:"0"+(h+1),title:v.title,desc:v.desc,plan:G,pw:(924*w).toFixed(0),ph:(664*w).toFixed(0),border:S?"#1E1A15":"rgba(30,26,21,.12)",bg:S?"#FFFFFF":"#FBF8F2",pick:function(){e.setRoom(d)}}}),B=JSON.stringify([t.room,t.mats,t.scene,t.intensity,t.kelvin,t.lamps]),At=this.memo("room",B,function(){return e.roomFaces(t)}),St=Math.max(.3,Math.min(t.stageW/1250,t.stageH/820)),js="scale3d("+St.toFixed(3)+","+St.toFixed(3)+","+St.toFixed(3)+") rotateX("+t.pitch+"deg) rotateY("+t.yaw+"deg) translate3d(0px,200px,0px)",Hs=Sn.map(function(d){var h=d===t.room;return{label:Ce[d].label,pressed:h,bg:h?"#EDEBE6":"transparent",fg:h?"#0C0D0E":"#EDEBE6",pick:function(){e.setRoom(d)}}}),Ws=[{id:"eye",label:"Eye level",p:-12,y:22},{id:"elev",label:"Elevated",p:-30,y:34},{id:"plan",label:"Plan",p:-84,y:0}],qs=Ws.map(function(d){var h=t.view===d.id;return{label:d.label,pressed:h,bg:h?"#EDEBE6":"transparent",fg:h?"#0C0D0E":"#EDEBE6",pick:function(){e.setState({view:d.id,pitch:d.p,yaw:d.y})}}}),Gs=function(d){e._drag={x:d.clientX,y:d.clientY,yaw:e.state.yaw,pitch:e.state.pitch},e.setState({dragging:!0})},Ks=function(d){if(e._drag){var h=e._drag,v=Math.max(-50,Math.min(60,Math.round(h.yaw+(d.clientX-h.x)*.25))),w=Math.max(-86,Math.min(-4,Math.round(h.pitch-(d.clientY-h.y)*.2)));(v!==e.state.yaw||w!==e.state.pitch)&&e.setState({yaw:v,pitch:w,view:"custom"})}},Js=function(){e._drag&&(e._drag=null,e.setState({dragging:!1}))},Xe=function(d,h){var v=ge[d.tex]||ge.none,w=s.shade(K(d.hex),h);return d.glow&&t.lamps&&(w=ze(w,[255,206,140],.55)),{c:J(w),img:v.img,sz:v.sz}},Ys=he.map(function(d){var h=d.id===t.slot,v=Xe(R(d.id,t.mats[d.id]),1);return{label:d.label,pressed:h,c:v.c,img:v.img,sz:v.sz,border:h?r:"rgba(237,235,230,.14)",bg:h?"rgba(237,235,230,.06)":"transparent",pick:function(){e.setState({slot:d.id})}}}),Xs=rt[t.slot].map(function(d){var h=t.mats[t.slot]===d.id,v=Xe(d,1);return{name:d.name,pressed:h,c:v.c,img:v.img,sz:v.sz,ring:h?"0 0 0 2px #111214, 0 0 0 4px "+r:"inset 0 0 0 1px rgba(255,255,255,.12)",fg:h?"#EDEBE6":"#A9A69F",pick:function(){var w=Object.assign({},e.state.mats);w[e.state.slot]=d.id,e.setState({mats:w})}}}),Qe=R(t.slot,t.mats[t.slot]),Ct=Xe(Qe,1),In="";he.forEach(function(d){d.id===t.slot&&(In=d.label)});var Qs={slot:In,name:Qe.name,finish:Qe.finish,note:Qe.note,c:Ct.c,img:Ct.img,sz:Ct.sz},Zs=de.map(function(d){var h=d.id===t.scene;return{name:d.name,sky:d.sky,pressed:h,fg:h?"#EDEBE6":"#A9A69F",ring:h?"0 0 0 2px #111214, 0 0 0 4px "+r:"inset 0 0 0 1px rgba(255,255,255,.12)",pick:function(){e.pickScene(d.id)}}}),ei=[{l:"6%",t:"16%",w:"50%",h:"62%",r:-5,z:1},{l:"44%",t:"10%",w:"40%",h:"48%",r:4,z:2},{l:"30%",t:"50%",w:"32%",h:"40%",r:-2,z:3},{l:"62%",t:"52%",w:"28%",h:"36%",r:7,z:4},{l:"10%",t:"62%",w:"22%",h:"28%",r:3,z:5}],ti=he.map(function(d,h){var v=R(d.id,t.mats[d.id]),w=Xe(v,1),S=ei[h];return{l:S.l,t:S.t,w:S.w,h:S.h,r:S.r,z:S.z,c:w.c,img:w.img,sz:w.sz,label:v.name}}),ni=he.map(function(d){var h=R(d.id,t.mats[d.id]);return{slot:d.label,name:h.name,finish:h.finish}}),ri=function(){var d={num:("0"+e.state.nextNum).slice(-2),room:e.state.room,mats:Object.assign({},e.state.mats),scene:e.state.scene,intensity:e.state.intensity,kelvin:e.state.kelvin,lamps:e.state.lamps,id:Date.now()};e.setState({saved:[d].concat(e.state.saved).slice(0,12),nextNum:e.state.nextNum+1,savedMsg:"Saved as composition "+d.num+" — see “Your residence”."})},si=function(){var d={};he.forEach(function(v){var w=rt[v.id];d[v.id]=w[Math.floor(Math.random()*w.length)].id});var h=de[Math.floor(Math.random()*de.length)];e.setState({mats:d,scene:h.id,intensity:h.i,kelvin:h.k,lamps:h.lamps,savedMsg:""})},ii=de.map(function(d){var h=d.id===t.scene;return{name:d.name,time:d.time,k:d.k,desc:d.desc,sky:d.sky,state:d.lamps?"lamps on":"daylight",border:h?r:"rgba(30,26,21,.08)",pick:function(){e.pickScene(d.id)}}}),ai=t.saved.map(function(d){var h=Ze(d.scene),v=Ot(d.kelvin),w=[v[0]/255*d.intensity*.8,v[1]/255*d.intensity*.8,v[2]/255*d.intensity*.8],S=.5+.6*d.intensity,G=[h.amb[0]*S,h.amb[1]*S,h.amb[2]*S];d.lamps&&(G=[G[0]+.17,G[1]+.11,G[2]+.04]);var I=Nt(w,G,.92),Pt=he.map(function(U){var Ae=R(U.id,d.mats[U.id]),Tn=ge[Ae.tex]||ge.none,Rt=I(K(Ae.hex),1);return Ae.glow&&d.lamps&&(Rt=ze(Rt,[255,206,140],.55)),{c:J(Rt),img:Tn.img,sz:Tn.sz}}),Fe=he.map(function(U){return R(U.id,d.mats[U.id]).name});return{num:d.num,sky:h.sky,chips:Pt,title:Ce[d.room].title,summary:h.name+" · "+d.kelvin+" K · "+Fe[0]+", "+Fe[1]+", "+Fe[4],restore:function(){var U=e.state;e.setState({fade:U.room!==d.room});var Ae=function(){e.setState({room:d.room,mats:Object.assign({},d.mats),scene:d.scene,intensity:d.intensity,kelvin:d.kelvin,lamps:d.lamps,fade:!1})};U.room!==d.room?setTimeout(Ae,320):Ae()},remove:function(){e.setState({saved:e.state.saved.filter(function(U){return U.id!==d.id})})}}}),oi=["Thursday","Friday","Saturday"].map(function(d){var h=t.vDay===d;return{label:d,pressed:h,bg:h?"#F4EFE6":"transparent",fg:h?"#171310":"#F4EFE6",pick:function(){e.setState({vDay:d})}}}),ci=["10:00 · Morning","14:00 · Noon","18:40 · Golden"].map(function(d){var h=t.vTime===d;return{label:d,pressed:h,bg:h?"#F4EFE6":"transparent",fg:h?"#171310":"#F4EFE6",pick:function(){e.setState({vTime:d})}}}),ke=t.saved.length,li="A host will write to "+t.vEmail+" to confirm "+t.vDay+" at "+t.vTime.split(" · ")[0]+". "+(ke?"Your "+ke+" saved composition"+(ke>1?"s":"")+" will be lit and waiting.":"Save compositions in the Atelier before you come and we will prepare them for you.");return{accent:r,savedCount:ke,menuOpen:t.menuOpen,menuCls:t.menuOpen?"open":"",toggleMenu:function(){e.setState({menuOpen:!e.state.menuOpen})},closeMenu:function(){e.state.menuOpen&&e.setState({menuOpen:!1})},heroFaces:c,heroT:l,heroMove:u,marquee:p,projItems:_,proj:b,projFaces:P,projT:y,projLift:x,projPrev:function(){e.setState({project:(e.state.project+pe.length-1)%pe.length})},projNext:function(){e.setState({project:(e.state.project+1)%pe.length})},enterProject:function(){e.applyPreset(pe[e.state.project].preset)},roomCards:L,roomTabs:Hs,roomTitle:a.title,roomDesc:a.desc,faces:At,camT:js,camTr:t.dragging?"none":"transform 1s cubic-bezier(.2,.7,.1,1)",roomOpacity:t.fade?0:1,stageBg:i.stage,stageCursor:t.dragging?"grabbing":"grab",setStage:this.setStage,stageAlt:a.title+" rendered in "+R("floor",t.mats.floor).name+", "+R("walls",t.mats.walls).name+" and "+R("textile",t.mats.textile).name+", lit for "+i.name.toLowerCase(),sceneLine:i.name+" · "+i.time+" · "+t.kelvin+" K",sceneTime:i.time+" — "+i.name,dragStart:Gs,dragMove:Ks,dragEnd:Js,viewBtns:qs,yawVal:t.yaw,onYaw:function(d){e.setState({yaw:Number(d.target.value),view:"custom"})},slotTabs:Ys,options:Xs,detail:Qs,sceneBtns:Zs,intensityVal:Math.round(t.intensity*100),intensityPct:Math.round(t.intensity*100),onIntensity:function(d){e.setState({intensity:Number(d.target.value)/100})},kelvinVal:t.kelvin,onKelvin:function(d){e.setState({kelvin:Number(d.target.value)})},toggleLamps:function(){e.setState({lamps:!e.state.lamps})},lampsPressed:t.lamps,lampsLabel:t.lamps?"ON":"OFF",lampsBg:t.lamps?"rgba(255,190,110,.14)":"transparent",lampsBorder:t.lamps?"rgba(255,190,110,.6)":"rgba(237,235,230,.2)",lampsFg:t.lamps?"#FFC98A":"#A9A69F",board:ti,specRows:ni,save:ri,surprise:si,savedMsg:t.savedMsg,studies:ii,saved:ai,hasSaved:ke>0,noSaved:ke===0,vName:t.vName,vEmail:t.vEmail,onVName:function(d){e.setState({vName:d.target.value,vErr:""})},onVEmail:function(d){e.setState({vEmail:d.target.value,vErr:""})},days:oi,times:ci,vErr:t.vErr,sent:t.sent,notSent:!t.sent,sentLine:li,submitVisit:function(){var d=e.state.vName.trim(),h=e.state.vEmail.trim();if(!d){e.setState({vErr:"Please add your name."});return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(h)){e.setState({vErr:"Please add a valid email address."});return}e.setState({sent:!0,vErr:""})},resetVisit:function(){e.setState({sent:!1})}}}};const vi=()=>{};var Pn={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wr=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},wi=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[t++],a=n[t++],o=n[t++],c=((s&7)<<18|(i&63)<<12|(a&63)<<6|o&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const i=n[t++],a=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},yr={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],a=s+1<n.length,o=a?n[s+1]:0,c=s+2<n.length,l=c?n[s+2]:0,u=i>>2,p=(i&3)<<4|o>>4;let f=(o&15)<<2|l>>6,g=l&63;c||(g=64,a||(f=64)),r.push(t[u],t[p],t[f],t[g])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(wr(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):wi(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=t[n.charAt(s++)],o=s<n.length?t[n.charAt(s)]:0;++s;const l=s<n.length?t[n.charAt(s)]:64;++s;const p=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||o==null||l==null||p==null)throw new yi;const f=i<<2|o>>4;if(r.push(f),l!==64){const g=o<<4&240|l>>2;if(r.push(g),p!==64){const _=l<<6&192|p;r.push(_)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class yi extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const _i=function(n){const e=wr(n);return yr.encodeByteArray(e,!0)},_r=function(n){return _i(n).replace(/\./g,"")},Er=function(n){try{return yr.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ei(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ii=()=>Ei().__FIREBASE_DEFAULTS__,Ti=()=>{if(typeof process>"u"||typeof Pn>"u")return;const n=Pn.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},xi=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&Er(n[1]);return e&&JSON.parse(e)},tn=()=>{try{return vi()||Ii()||Ti()||xi()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},ki=n=>{var e,t;return(t=(e=tn())==null?void 0:e.emulatorHosts)==null?void 0:t[n]},Ir=()=>{var n;return(n=tn())==null?void 0:n.config},Tr=n=>{var e;return(e=tn())==null?void 0:e[`_${n}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xr{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function k(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Ai(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(k())}function Si(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function nn(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Ci(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Pi(){const n=k();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function rn(){try{return typeof indexedDB=="object"}catch{return!1}}function sn(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var i;e(((i=s.error)==null?void 0:i.message)||"")}}catch(t){e(t)}})}function kr(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ri="FirebaseError";class W extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=Ri,Object.setPrototypeOf(this,W.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,xe.prototype.create)}}class xe{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?Di(i,r):"Error",o=`${this.serviceName}: ${a} (${s}).`;return new W(s,o,r)}}function Di(n,e){try{let t=0,r="";for(;t<n.length;){const s=n.indexOf("{$",t);if(s===-1){r+=n.substring(t);break}const i=n.indexOf("}",s+2);if(i===-1){r+=n.substring(t);break}const a=n.substring(s+2,i),o=e[a];r+=n.substring(t,s)+(o!=null?String(o):`<${a}?>`),t=i+1}return r}catch{return n}}function Oi(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function ye(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const s of t){if(!r.includes(s))return!1;const i=n[s],a=e[s];if(Rn(i)&&Rn(a)){if(!ye(i,a))return!1}else if(i!==a)return!1}for(const s of r)if(!t.includes(s))return!1;return!0}function Rn(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function We(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Be(n){const e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Ue(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Ni(n,e){const t=new Mi(n,e);return t.subscribe.bind(t)}class Mi{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");Li(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=Lt),s.error===void 0&&(s.error=Lt),s.complete===void 0&&(s.complete=Lt);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Li(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Lt(){}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fi=1e3,zi=2,Bi=4*60*60*1e3,Ui=.5;function Dn(n,e=Fi,t=zi){const r=e*Math.pow(t,n),s=Math.round(Ui*r*(Math.random()-.5)*2);return Math.min(Bi,r+s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function C(n){return n&&n._delegate?n._delegate:n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function an(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function $i(n){return(await fetch(n,{credentials:"include"})).ok}class j{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const me="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vi{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new xr;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Hi(e))try{this.getOrInitializeService({instanceIdentifier:me})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=me){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=me){return this.instances.has(e)}getOptions(e=me){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[i,a]of this.instancesDeferred.entries()){const o=this.normalizeInstanceIdentifier(i);r===o&&a.resolve(s)}return s}onInit(e,t){const r=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:ji(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=me){return this.component?this.component.multipleInstances?e:me:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function ji(n){return n===me?void 0:n}function Hi(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wi{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Vi(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var E;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(E||(E={}));const qi={debug:E.DEBUG,verbose:E.VERBOSE,info:E.INFO,warn:E.WARN,error:E.ERROR,silent:E.SILENT},Gi=E.INFO,Ki={[E.DEBUG]:"log",[E.VERBOSE]:"log",[E.INFO]:"info",[E.WARN]:"warn",[E.ERROR]:"error"},Ji=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),s=Ki[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class on{constructor(e){this.name=e,this._logLevel=Gi,this._logHandler=Ji,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in E))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?qi[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,E.DEBUG,...e),this._logHandler(this,E.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,E.VERBOSE,...e),this._logHandler(this,E.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,E.INFO,...e),this._logHandler(this,E.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,E.WARN,...e),this._logHandler(this,E.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,E.ERROR,...e),this._logHandler(this,E.ERROR,...e)}}const Yi=(n,e)=>e.some(t=>n instanceof t);let On,Nn;function Xi(){return On||(On=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Qi(){return Nn||(Nn=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Ar=new WeakMap,qt=new WeakMap,Sr=new WeakMap,Ft=new WeakMap,cn=new WeakMap;function Zi(n){const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",a)},i=()=>{t(ue(n.result)),s()},a=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Ar.set(t,n)}).catch(()=>{}),cn.set(e,n),e}function ea(n){if(qt.has(n))return;const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",a),n.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",a),n.addEventListener("abort",a)});qt.set(n,e)}let Gt={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return qt.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Sr.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return ue(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function ta(n){Gt=n(Gt)}function na(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(zt(this),e,...t);return Sr.set(r,e.sort?e.sort():[e]),ue(r)}:Qi().includes(n)?function(...e){return n.apply(zt(this),e),ue(Ar.get(this))}:function(...e){return ue(n.apply(zt(this),e))}}function ra(n){return typeof n=="function"?na(n):(n instanceof IDBTransaction&&ea(n),Yi(n,Xi())?new Proxy(n,Gt):n)}function ue(n){if(n instanceof IDBRequest)return Zi(n);if(Ft.has(n))return Ft.get(n);const e=ra(n);return e!==n&&(Ft.set(n,e),cn.set(e,n)),e}const zt=n=>cn.get(n);function Cr(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){const a=indexedDB.open(n,e),o=ue(a);return r&&a.addEventListener("upgradeneeded",c=>{r(ue(a.result),c.oldVersion,c.newVersion,ue(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),o.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),o}const sa=["get","getKey","getAll","getAllKeys","count"],ia=["put","add","delete","clear"],Bt=new Map;function Mn(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Bt.get(e))return Bt.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,s=ia.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||sa.includes(t)))return;const i=async function(a,...o){const c=this.transaction(a,s?"readwrite":"readonly");let l=c.store;return r&&(l=l.index(o.shift())),(await Promise.all([l[t](...o),s&&c.done]))[0]};return Bt.set(e,i),i}ta(n=>({...n,get:(e,t,r)=>Mn(e,t)||n.get(e,t,r),has:(e,t)=>!!Mn(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aa{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(oa(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function oa(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Kt="@firebase/app",Ln="0.16.7";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const H=new on("@firebase/app"),ca="@firebase/app-compat",la="@firebase/analytics-compat",da="@firebase/analytics",ua="@firebase/app-check-compat",ha="@firebase/app-check",pa="@firebase/auth",fa="@firebase/auth-compat",ma="@firebase/crashlytics",ga="@firebase/database",ba="@firebase/data-connect",va="@firebase/database-compat",wa="@firebase/functions",ya="@firebase/functions-compat",_a="@firebase/installations",Ea="@firebase/installations-compat",Ia="@firebase/messaging",Ta="@firebase/messaging-compat",xa="@firebase/performance",ka="@firebase/performance-compat",Aa="@firebase/remote-config",Sa="@firebase/remote-config-compat",Ca="@firebase/storage",Pa="@firebase/storage-compat",Ra="@firebase/firestore",Da="@firebase/ai",Oa="@firebase/firestore-compat",Na="firebase",Ma="13.4.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jt="[DEFAULT]",La={[Kt]:"fire-core",[ca]:"fire-core-compat",[da]:"fire-analytics",[la]:"fire-analytics-compat",[ha]:"fire-app-check",[ua]:"fire-app-check-compat",[pa]:"fire-auth",[fa]:"fire-auth-compat",[ma]:"fire-cls",[ga]:"fire-rtdb",[ba]:"fire-data-connect",[va]:"fire-rtdb-compat",[wa]:"fire-fn",[ya]:"fire-fn-compat",[_a]:"fire-iid",[Ea]:"fire-iid-compat",[Ia]:"fire-fcm",[Ta]:"fire-fcm-compat",[xa]:"fire-perf",[ka]:"fire-perf-compat",[Aa]:"fire-rc",[Sa]:"fire-rc-compat",[Ca]:"fire-gcs",[Pa]:"fire-gcs-compat",[Ra]:"fire-fst",[Oa]:"fire-fst-compat",[Da]:"fire-vertex","fire-js":"fire-js",[Na]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dt=new Map,Fa=new Map,Yt=new Map;function Fn(n,e){try{n.container.addComponent(e)}catch(t){H.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function te(n){const e=n.name;if(Yt.has(e))return H.debug(`There were multiple attempts to register component ${e}.`),!1;Yt.set(e,n);for(const t of dt.values())Fn(t,n);for(const t of Fa.values())Fn(t,n);return!0}function Me(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function O(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const za={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},X=new xe("app","Firebase",za);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ba{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new j("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw X.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qe=Ma;function Pr(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r={name:Jt,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw X.create("bad-app-name",{appName:String(s)});if(t||(t=Ir()),!t)throw X.create("no-options");const i=dt.get(s);if(i)if(ye(t,i.options)){if(ye(r,i.config))return i;throw X.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(r)})}else throw X.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});const a=new Wi(s);for(const c of Yt.values())a.addComponent(c);const o=new Ba(t,r,a);return dt.set(s,o),o}function Rr(n=Jt){const e=dt.get(n);if(!e&&n===Jt&&Ir())return Pr();if(!e)throw X.create("no-app",{appName:n});return e}function $(n,e,t){let r=La[n]??n;t&&(r+=`-${t}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const a=[`Unable to register library "${r}" with version "${e}":`];s&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),H.warn(a.join(" "));return}te(new j(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ua="firebase-heartbeat-database",$a=1,je="firebase-heartbeat-store";let Ut=null;function Dr(){return Ut||(Ut=Cr(Ua,$a,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(je)}catch(t){console.warn(t)}}}}).catch(n=>{throw X.create("idb-open",{originalErrorMessage:n.message})})),Ut}async function Va(n){try{const t=(await Dr()).transaction(je),r=await t.objectStore(je).get(Or(n));return await t.done,r}catch(e){if(e instanceof W)H.warn(e.message);else{const t=X.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});H.warn(t.message)}}}async function zn(n,e){try{const r=(await Dr()).transaction(je,"readwrite");await r.objectStore(je).put(e,Or(n)),await r.done}catch(t){if(t instanceof W)H.warn(t.message);else{const r=X.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});H.warn(r.message)}}}function Or(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ja=1024,Ha=30;class Wa{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Ga(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Bn();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(a=>a.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>Ha){const a=Ka(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){H.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Bn(),{heartbeatsToSend:r,unsentEntries:s}=qa(this._heartbeatsCache.heartbeats),i=_r(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return H.warn(t),""}}}function Bn(){return new Date().toISOString().substring(0,10)}function qa(n,e=ja){const t=[];let r=n.slice();for(const s of n){const i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),Un(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Un(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class Ga{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return rn()?sn().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await Va(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return zn(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return zn(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Un(n){return _r(JSON.stringify({version:2,heartbeats:n})).length}function Ka(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ja(n){te(new j("platform-logger",e=>new aa(e),"PRIVATE")),te(new j("heartbeat",e=>new Wa(e),"PRIVATE")),$(Kt,Ln,n),$(Kt,Ln,"esm2020"),$("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xt="firebase-js-sdk-policy",Ya=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"];let et,Nr=!1;function Mr(n){if(!Ya.some(t=>n.startsWith(t)&&(n.length===t.length||n.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${n}`);return n}function Xa(){if(et===void 0){et=null;const n=typeof window<"u"?window.trustedTypes:void 0;if(n!=null&&n.createPolicy)try{et=n.createPolicy(Xt,{createScriptURL:Mr})}catch{Nr=!0}}return et}function Lr(n,e){Mr(e);const t=Xa();if(t){n.src=t.createScriptURL(e);return}try{n.src=e}catch(r){throw Nr&&H.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${Xt}" Trusted Types policy. To fix this, add "${Xt}" to the trusted-types directive of the page's Content-Security-Policy.`),r}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ja("");function Fr(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Qa=Fr,zr=new xe("auth","Firebase",Fr());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ut=new on("@firebase/auth");function st(n,...e){ut.logLevel<=E.WARN&&ut.warn(`Auth (${qe}): ${n}`,...e)}function it(n,...e){ut.logLevel<=E.ERROR&&ut.error(`Auth (${qe}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function M(n,...e){throw ln(n,...e)}function z(n,...e){return ln(n,...e)}function yt(n,e,t){const r={...Qa(),[e]:t};return new xe("auth","Firebase",r).create(e,{appName:n.name})}function ee(n){return yt(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Za(n,e,t){const r=t;if(!(e instanceof r))throw r.name!==e.constructor.name&&M(n,"argument-error"),yt(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function ln(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return zr.create(n,...e)}function m(n,e,...t){if(!n)throw ln(e,...t)}function Q(n){const e="INTERNAL ASSERTION FAILED: "+n;throw it(e),new Error(e)}function ne(n,e){n||Q(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qt(){var n;return typeof self<"u"&&((n=self.location)==null?void 0:n.href)||""}function eo(){return $n()==="http:"||$n()==="https:"}function $n(){var n;return typeof self<"u"&&((n=self.location)==null?void 0:n.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function to(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(eo()||nn()||"connection"in navigator)?navigator.onLine:!0}function no(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ge{constructor(e,t){this.shortDelay=e,this.longDelay=t,ne(t>e,"Short delay should be less than long delay!"),this.isMobile=Ai()||Ci()}get(){return to()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dn(n,e){ne(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Br{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Q("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Q("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Q("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ro={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const so=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],io=new Ge(3e4,6e4);function re(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function q(n,e,t,r,s={}){return Ur(n,s,async()=>{let i={},a={};r&&(e==="GET"?a=r:i={body:JSON.stringify(r)});const o=We({...a,key:n.config.apiKey}).slice(1),c=await n._getAdditionalHeaders();c["Content-Type"]="application/json",n.languageCode&&(c["X-Firebase-Locale"]=n.languageCode);const l={method:e,headers:c,...i};return Si()||(l.referrerPolicy="strict-origin-when-cross-origin"),n.emulatorConfig&&an(n.emulatorConfig.host)&&(l.credentials="include"),Br.fetch()(await $r(n,n.config.apiHost,t,o),l)})}async function Ur(n,e,t){n._canInitEmulator=!1;const r={...ro,...e};try{const s=new oo(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const a=await i.json();if("needConfirmation"in a)throw tt(n,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{const o=i.ok?a.errorMessage:a.error.message,[c,l]=o.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw tt(n,"credential-already-in-use",a);if(c==="EMAIL_EXISTS")throw tt(n,"email-already-in-use",a);if(c==="USER_DISABLED")throw tt(n,"user-disabled",a);const u=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(l)throw yt(n,u,l);M(n,u)}}catch(s){if(s instanceof W)throw s;M(n,"network-request-failed",{message:String(s)})}}async function Ke(n,e,t,r,s={}){const i=await q(n,e,t,r,s);return"mfaPendingCredential"in i&&M(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function $r(n,e,t,r){const s=`${e}${t}?${r}`,i=n,a=i.config.emulator?dn(n.config,s):`${n.config.apiScheme}://${s}`;return so.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function ao(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class oo{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(z(this.auth,"network-request-failed")),io.get())})}}function tt(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const s=z(n,e,r);return s.customData._tokenResponse=t,s}function Vn(n){return n!==void 0&&n.enterprise!==void 0}class co{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return ao(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function lo(n,e){return q(n,"GET","/v2/recaptchaConfig",re(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function uo(n,e){return q(n,"POST","/v1/accounts:delete",e)}async function ht(n,e){return q(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $e(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function ho(n,e=!1){const t=C(n),r=await t.getIdToken(e),s=un(r);m(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,a=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:$e($t(s.auth_time)),issuedAtTime:$e($t(s.iat)),expirationTime:$e($t(s.exp)),signInProvider:a||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function $t(n){return Number(n)*1e3}function un(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return it("JWT malformed, contained fewer than 3 sections"),null;try{const s=Er(t);return s?JSON.parse(s):(it("Failed to decode base64 JWT payload"),null)}catch(s){return it("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function jn(n){const e=un(n);return m(e,"internal-error"),m(typeof e.exp<"u","internal-error"),m(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ne(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw Vr(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function Vr(n){return n instanceof W?n.code==="auth/user-disabled"||n.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class po{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zt{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=$e(this.lastLoginAt),this.creationTime=$e(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function pt(n){var p;const e=n.auth,t=await n.getIdToken(),r=await Ne(n,ht(e,{idToken:t}));m(r==null?void 0:r.users.length,e,"internal-error");const s=r.users[0];n._notifyReloadListener(s);const i=(p=s.providerUserInfo)!=null&&p.length?jr(s.providerUserInfo):[],a=mo(n.providerData,i),o=n.isAnonymous,c=!(n.email&&s.passwordHash)&&!(a!=null&&a.length),l=o?c:!1,u={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new Zt(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(n,u)}async function fo(n){const e=C(n);await pt(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function mo(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function jr(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function go(n,e){const t=await Ur(n,{},async()=>{const r=We({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,a=await $r(n,s,"/v1/token",`key=${i}`),o=await n._getAdditionalHeaders();o["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:o,body:r};return n.emulatorConfig&&an(n.emulatorConfig.host)&&(c.credentials="include"),Br.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function bo(n,e){return q(n,"POST","/v2/accounts:revokeToken",re(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Re{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){m(e.idToken,"internal-error"),m(typeof e.idToken<"u","internal-error"),m(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):jn(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){m(e.length!==0,"internal-error");const t=jn(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(m(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:s,expiresIn:i}=await go(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:s,expirationTime:i}=t,a=new Re;return r&&(m(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),s&&(m(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(m(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Re,this.toJSON())}_performRefresh(){return Q("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ie(n,e){m(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class F{constructor({uid:e,auth:t,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new po(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Zt(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const t=await Ne(this,this.stsTokenManager.getToken(this.auth,e));return m(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return ho(this,e)}reload(){return fo(this)}_assign(e){this!==e&&(m(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new F({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){m(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await pt(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(O(this.auth.app))return Promise.reject(ee(this.auth));const e=await this.getIdToken();return await Ne(this,uo(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){const r=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,a=t.photoURL??void 0,o=t.tenantId??void 0,c=t._redirectEventId??void 0,l=t.createdAt??void 0,u=t.lastLoginAt??void 0,{uid:p,emailVerified:f,isAnonymous:g,providerData:_,stsTokenManager:T}=t;m(p&&T,e,"internal-error");const P=Re.fromJSON(this.name,T);m(typeof p=="string",e,"internal-error"),ie(r,e.name),ie(s,e.name),m(typeof f=="boolean",e,"internal-error"),m(typeof g=="boolean",e,"internal-error"),ie(i,e.name),ie(a,e.name),ie(o,e.name),ie(c,e.name),ie(l,e.name),ie(u,e.name);const b=new F({uid:p,auth:e,email:s,emailVerified:f,displayName:r,isAnonymous:g,photoURL:a,phoneNumber:i,tenantId:o,stsTokenManager:P,createdAt:l,lastLoginAt:u});return _&&Array.isArray(_)&&(b.providerData=_.map(y=>({...y}))),c&&(b._redirectEventId=c),b}static async _fromIdTokenResponse(e,t,r=!1){const s=new Re;s.updateFromServerResponse(t);const i=new F({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await pt(i),i}static async _fromGetAccountInfoResponse(e,t,r){const s=t.users[0];m(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?jr(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),o=new Re;o.updateFromIdToken(r);const c=new F({uid:s.localId,auth:e,stsTokenManager:o,isAnonymous:a}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Zt(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(c,l),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hn=new Map;function Z(n){ne(n instanceof Function,"Expected a class definition");let e=Hn.get(n);return e?(ne(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Hn.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hr{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Hr.type="NONE";const Wn=Hr;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function at(n,e,t){return`firebase:${n}:${e}:${t}`}class we{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=at(this.userKey,s.apiKey,i),this.fullPersistenceKey=at("persistence",s.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t);try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await ht(this.auth,{idToken:e}).catch(()=>{});return t?F._fromGetAccountInfoResponse(this.auth,t,e):null}return F._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,r="authUser"){if(!t.length)return new we(Z(Wn),e,r);const s=at(r,e.config.apiKey,e.name);let i=null,a=null;const o=new Set;for(const f of t){let g=null;try{g=await f._get(s)}catch{o.add(f);continue}try{if(g){let _;if(typeof g=="string"){const T=await ht(e,{idToken:g}).catch(()=>{});if(!T)break;_=await F._fromGetAccountInfoResponse(e,T,g)}else _=F._fromJSON(e,g);i=_,a=f;break}}catch{}}const c=(await Promise.all(t.map(async f=>{try{if(await f._isAvailable())return f;f._lastProbeTimedOut&&o.add(f)}catch{return}}))).filter(f=>f);let l=c[0]||Z(Wn),u=null;a&&i&&(a!==l&&(u=i),l=a);const p=c.filter(f=>f._shouldAllowMigration);return!l._shouldAllowMigration||!p.length?new we(l,e,r):(l=p[0],u&&await l._set(s,u.toJSON()),await Promise.all(t.map(async f=>{if(f!==l&&!o.has(f))try{await f._remove(s)}catch{}})),new we(l,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qn(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Kr(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Wr(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Yr(e))return"Blackberry";if(Xr(e))return"Webos";if(qr(e))return"Safari";if((e.includes("chrome/")||Gr(e))&&!e.includes("edge/"))return"Chrome";if(Jr(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Wr(n=k()){return/firefox\//i.test(n)}function qr(n=k()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Gr(n=k()){return/crios\//i.test(n)}function Kr(n=k()){return/iemobile/i.test(n)}function Jr(n=k()){return/android/i.test(n)}function Yr(n=k()){return/blackberry/i.test(n)}function Xr(n=k()){return/webos/i.test(n)}function hn(n=k()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function vo(n=k()){var e;return hn(n)&&!!((e=window.navigator)!=null&&e.standalone)}function wo(){return Pi()&&document.documentMode===10}function Qr(n=k()){return hn(n)||Jr(n)||Xr(n)||Yr(n)||/windows phone/i.test(n)||Kr(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zr(n,e=[]){let t;switch(n){case"Browser":t=qn(k());break;case"Worker":t=`${qn(k())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${qe}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yo{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=i=>new Promise((a,o)=>{try{const c=e(i);a(c)}catch(c){o(c)}});r.onAbort=t,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _o(n,e={}){return q(n,"GET","/v2/passwordPolicy",re(n,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Eo=6;class Io{constructor(e){var r;const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??Eo,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((r=e.allowedNonAlphanumericCharacters)==null?void 0:r.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class To{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Gn(this),this.idTokenSubscription=new Gn(this),this.beforeStateQueue=new yo(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=zr,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Z(t)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted){try{this.persistenceManager=await we.create(this,e)}catch(a){st(`Failed to initialize persistence: ${a}`),this.persistenceManager=await we.create(this,[])}finally{(r=this._resolvePersistenceManagerAvailable)==null||r.call(this)}if(!this._deleted){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(a){st(`Failed to initialize current user: ${a}`)}this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await ht(this,{idToken:e}),r=await F._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if(O(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(o,o))}):this.directlySetCurrentUser(null)}const t=await this.assertedPersistence.getCurrentUser();let r=t,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(i=this.redirectUser)==null?void 0:i._redirectEventId,o=r==null?void 0:r._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===o)&&(c!=null&&c.user)&&(r=c.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(a){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return m(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await pt(e)}catch(t){if(Vr(t))return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=no()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(O(this.app))return Promise.reject(ee(this));const t=e?C(e):null;return t&&m(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&m(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return O(this.app)?Promise.reject(ee(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return O(this.app)?Promise.reject(ee(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Z(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await _o(this),t=new Io(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new xe("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await bo(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Z(e)||this._popupRedirectResolver;m(t,this,"argument-error"),this.redirectPersistenceManager=await we.create(this,[Z(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)==null?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((t=this.currentUser)==null?void 0:t.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let a=!1;const o=this._isInitialized?Promise.resolve():this._initializationPromise;if(m(o,this,"internal-error"),o.then(()=>{a||i(this.currentUser)}).catch(c=>{if(!a)if(typeof t!="function"&&t.error)t.error(c);else if(r)r(c);else throw c}),typeof t=="function"){const c=e.addObserver(t,r,s);return()=>{a=!0,c()}}else{const c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e){if(this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,this.persistenceManager)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(t){const r=(t==null?void 0:t.message)||String(t),s=yt(this,"internal-error",`An internal AuthError has occurred: ${r}`);throw s.customData={originalError:t},s}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return m(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Zr(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());t&&(e["X-Firebase-Client"]=t);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var t;if(O(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((t=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:t.getToken());return e!=null&&e.error&&st(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function se(n){return C(n)}class Gn{constructor(e){this.auth=e,this.observer=null,this.addObserver=Ni(t=>this.observer=t)}get next(){return m(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let _t={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function xo(n){_t=n}function es(n){return _t.loadJS(n)}function ko(){return _t.recaptchaEnterpriseScript}function Ao(){return _t.gapiScript}function So(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class Co{constructor(){this.enterprise=new Po}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class Po{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ro="recaptcha-enterprise",ts="NO_RECAPTCHA",Kn="onFirebaseAuthREInstanceReady";class ae{constructor(e){this.type=Ro,this.auth=se(e)}async verify(e="verify",t=!1){async function r(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,o)=>{lo(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)o(new Error("recaptcha Enterprise site key undefined"));else{const l=new co(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,a(l.siteKey)}}).catch(c=>{o(c)})})}function s(i,a,o){const c=window.grecaptcha;Vn(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(l=>{a(l)}).catch(()=>{a(ts)})}):o(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Co().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{r(this.auth).then(async o=>{if(!t&&Vn(window.grecaptcha)&&ae.scriptInjectionDeferred)await ae.scriptInjectionDeferred.promise,s(o,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=ko();c.length!==0&&(c+=o+`&onload=${Kn}`),ae.scriptInjectionDeferred=new xr,window[Kn]=()=>{var l;(l=ae.scriptInjectionDeferred)==null||l.resolve()},es(c).then(()=>{var l;return(l=ae.scriptInjectionDeferred)==null?void 0:l.promise}).then(()=>{s(o,i,a)}).catch(l=>{a(l)})}}).catch(o=>{a(o)})})}}ae.scriptInjectionDeferred=null;async function Jn(n,e,t,r=!1,s=!1){const i=new ae(n);let a;if(s)a=ts;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}const o={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in o){const c=o.phoneEnrollmentInfo.phoneNumber,l=o.phoneEnrollmentInfo.recaptchaToken;Object.assign(o,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in o){const c=o.phoneSignInInfo.recaptchaToken;Object.assign(o,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return o}return r?Object.assign(o,{captchaResp:a}):Object.assign(o,{captchaResponse:a}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function ft(n,e,t,r,s){var i;if((i=n._getRecaptchaConfig())!=null&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const a=await Jn(n,e,t,t==="getOobCode");return r(n,a)}else return r(n,e).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const o=await Jn(n,e,t,t==="getOobCode");return r(n,o)}else return Promise.reject(a)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Do(n,e){const t=Me(n,"auth");if(t.isInitialized()){const s=t.getImmediate(),i=t.getOptions();if(ye(i,e??{}))return s;M(s,"already-initialized")}return t.initialize({options:e})}function Oo(n,e){const t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(Z);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function No(n,e,t){const r=se(n);m(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=ns(e),{host:a,port:o}=Mo(e),c=o===null?"":`:${o}`,l={url:`${i}//${a}${c}/`},u=Object.freeze({host:a,port:o,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){m(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),m(ye(l,r.config.emulator)&&ye(u,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=l,r.emulatorConfig=u,r.settings.appVerificationDisabledForTesting=!0,an(a)?$i(`${i}//${a}${c}`):Lo()}function ns(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function Mo(n){const e=ns(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:Yn(r.substr(i.length+1))}}else{const[i,a]=r.split(":");return{host:i,port:Yn(a)}}}function Yn(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function Lo(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pn{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Q("not implemented")}_getIdTokenResponse(e){return Q("not implemented")}_linkToIdToken(e,t){return Q("not implemented")}_getReauthenticationResolver(e){return Q("not implemented")}}async function Fo(n,e){return q(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zo(n,e){return Ke(n,"POST","/v1/accounts:signInWithPassword",re(n,e))}async function Bo(n,e){return q(n,"POST","/v1/accounts:sendOobCode",re(n,e))}async function Uo(n,e){return Bo(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $o(n,e){return Ke(n,"POST","/v1/accounts:signInWithEmailLink",re(n,e))}async function Vo(n,e){return Ke(n,"POST","/v1/accounts:signInWithEmailLink",re(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class He extends pn{constructor(e,t,r,s=null){super("password",r),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new He(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new He(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ft(e,t,"signInWithPassword",zo);case"emailLink":return $o(e,{email:this._email,oobCode:this._password});default:M(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ft(e,r,"signUpPassword",Fo);case"emailLink":return Vo(e,{idToken:t,email:this._email,oobCode:this._password});default:M(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function De(n,e){return Ke(n,"POST","/v1/accounts:signInWithIdp",re(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jo="http://localhost";class _e extends pn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new _e(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):M("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=t;if(!r||!s)return null;const a=new _e(r,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){const t=this.buildRequest();return De(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,De(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,De(e,t)}buildRequest(){const e={requestUri:jo,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=We(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ho(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Wo(n){const e=Be(Ue(n)).link,t=e?Be(Ue(e)).deep_link_id:null,r=Be(Ue(n)).deep_link_id;return(r?Be(Ue(r)).link:null)||r||t||e||n}class fn{constructor(e){const t=Be(Ue(e)),r=t.apiKey??null,s=t.oobCode??null,i=Ho(t.mode??null);m(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){const t=Wo(e);try{return new fn(t)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Le{constructor(){this.providerId=Le.PROVIDER_ID}static credential(e,t){return He._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const r=fn.parseLink(t);return m(r,"argument-error"),He._fromEmailAndCode(e,r.code,r.tenantId)}}Le.PROVIDER_ID="password";Le.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Le.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mn{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Je extends mn{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oe extends Je{constructor(){super("facebook.com")}static credential(e){return _e._fromParams({providerId:oe.PROVIDER_ID,signInMethod:oe.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return oe.credentialFromTaggedObject(e)}static credentialFromError(e){return oe.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return oe.credential(e.oauthAccessToken)}catch{return null}}}oe.FACEBOOK_SIGN_IN_METHOD="facebook.com";oe.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Y extends Je{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return _e._fromParams({providerId:Y.PROVIDER_ID,signInMethod:Y.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Y.credentialFromTaggedObject(e)}static credentialFromError(e){return Y.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return Y.credential(t,r)}catch{return null}}}Y.GOOGLE_SIGN_IN_METHOD="google.com";Y.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ce extends Je{constructor(){super("github.com")}static credential(e){return _e._fromParams({providerId:ce.PROVIDER_ID,signInMethod:ce.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return ce.credentialFromTaggedObject(e)}static credentialFromError(e){return ce.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return ce.credential(e.oauthAccessToken)}catch{return null}}}ce.GITHUB_SIGN_IN_METHOD="github.com";ce.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class le extends Je{constructor(){super("twitter.com")}static credential(e,t){return _e._fromParams({providerId:le.PROVIDER_ID,signInMethod:le.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return le.credentialFromTaggedObject(e)}static credentialFromError(e){return le.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return le.credential(t,r)}catch{return null}}}le.TWITTER_SIGN_IN_METHOD="twitter.com";le.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qo(n,e){return Ke(n,"POST","/v1/accounts:signUp",re(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ee{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){const i=await F._fromIdTokenResponse(e,r,s),a=Xn(r);return new Ee({user:i,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const s=Xn(r);return new Ee({user:e,providerId:s,_tokenResponse:r,operationType:t})}}function Xn(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mt extends W{constructor(e,t,r,s){super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,mt.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new mt(e,t,r,s)}}function rs(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?mt._fromErrorAndOperation(n,i,e,r):i})}async function Go(n,e,t=!1){const r=await Ne(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Ee._forOperation(n,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ko(n,e,t=!1){const{auth:r}=n;if(O(r.app))return Promise.reject(ee(r));const s="reauthenticate";try{const i=await Ne(n,rs(r,s,e,n),t);m(i.idToken,r,"internal-error");const a=un(i.idToken);m(a,r,"internal-error");const{sub:o}=a;return m(n.uid===o,r,"user-mismatch"),Ee._forOperation(n,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&M(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ss(n,e,t=!1){if(O(n.app))return Promise.reject(ee(n));const r="signIn",s=await rs(n,r,e),i=await Ee._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}async function Jo(n,e){return ss(se(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function is(n){const e=se(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function Yo(n,e,t){const r=se(n);await ft(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",Uo)}async function Xo(n,e,t){if(O(n.app))return Promise.reject(ee(n));const r=se(n),a=await ft(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",qo).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&is(n),c}),o=await Ee._fromIdTokenResponse(r,"signIn",a);return await r._updateCurrentUser(o.user),o}function Qo(n,e,t){return O(n.app)?Promise.reject(ee(n)):Jo(C(n),Le.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&is(n),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Zo(n,e){return q(n,"POST","/v1/accounts:update",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ec(n,e){const{displayName:t,photoURL:r}=e;if(t===void 0&&r===void 0)return;const s=C(n),a={idToken:await s.getIdToken(),displayName:t,photoUrl:r,returnSecureToken:!0},o=await Ne(s,Zo(s.auth,a));s.displayName=o.displayName||null,s.photoURL=o.photoUrl||null;const c=s.providerData.find(({providerId:l})=>l==="password");c&&(c.displayName=s.displayName,c.photoURL=s.photoURL),await s._updateTokensIfNecessary(o)}function tc(n,e,t,r){return C(n).onIdTokenChanged(e,t,r)}function nc(n,e,t){return C(n).beforeAuthStateChanged(e,t)}function rc(n,e,t,r){return C(n).onAuthStateChanged(e,t,r)}function sc(n){return C(n).signOut()}const gt="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class as{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(gt,"1"),this.storage.removeItem(gt),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ic=1e3,ac=10;class os extends as{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Qr(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,o,c)=>{this.notifyListeners(a,c)});return}const r=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},i=this.storage.getItem(r);wo()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,ac):s()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},ic)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}os.type="LOCAL";const oc=os;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cs extends as{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}cs.type="SESSION";const ls=cs;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cc(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Et{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const r=new Et(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!(a!=null&&a.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const o=Array.from(a).map(async l=>l(t.origin,i)),c=await cc(o);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Et.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gn(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lc{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((o,c)=>{const l=gn("",20);s.port1.start();const u=setTimeout(()=>{c(new Error("unsupported_event"))},r);a={messageChannel:s,onMessage(p){const f=p;if(f.data.eventId===l)switch(f.data.status){case"ack":clearTimeout(u),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),o(f.data.response);break;default:clearTimeout(u),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function V(){return window}function dc(n){V().location.href=n}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ds(){return typeof V().WorkerGlobalScope<"u"&&typeof V().importScripts=="function"}async function uc(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function hc(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)==null?void 0:n.controller)||null}function pc(){return ds()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const us="firebaseLocalStorageDb",fc=1,bt="firebaseLocalStorage",hs="fbase_key",mc=800,gc=3,Qn=800,It=2500,Ve="DB_TIMEOUT";class Ye{constructor(e){this.request=e}toPromise(e=It){return new Promise((t,r)=>{let s=!1;const i=setTimeout(()=>{var a;if(!s){s=!0;try{(a=this.request.transaction)==null||a.abort()}catch{}r(new Error(Ve))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),r(this.request.error))})})}}function Tt(n,e){return n.transaction([bt],e?"readwrite":"readonly").objectStore(bt)}function bc(){const n=indexedDB.deleteDatabase(us);return new Ye(n).toPromise()}function ps(){const n=indexedDB.open(us,fc);return new Promise((e,t)=>{let r=!1;const s=setTimeout(()=>{r||(r=!0,t(new Error(Ve)))},It);n.addEventListener("error",()=>{r||(r=!0,clearTimeout(s),t(n.error))}),n.addEventListener("upgradeneeded",()=>{const i=n.result;try{i.createObjectStore(bt,{keyPath:hs})}catch(a){r||(r=!0,clearTimeout(s),t(a))}}),n.addEventListener("success",async()=>{const i=n.result;if(r){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(bt))r=!0,e(i);else{i.close();try{await bc();const a=await ps();r=!0,e(a)}catch(a){r||(r=!0,t(a))}}})})}async function Zn(n,e,t,r=It){const s=Tt(n,!0).put({[hs]:e,value:t});return new Ye(s).toPromise(r)}async function vc(n,e){const t=Tt(n,!1).get(e),r=await new Ye(t).toPromise();return r===void 0?null:r.value}function er(n,e,t=It){const r=Tt(n,!0).delete(e);return new Ye(r).toPromise(t)}class fs{registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow))}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow))}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.isClosing=!1,this.pendingWrites=0,this._lastProbeTimedOut=!1,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopPolling(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&(this.isClosing=!1,Object.keys(this.listeners).length>0&&this.startPolling())},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const e=ps();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e){let t=0;for(;;){let r,s=null;try{const i=this._openDb();return s=this.dbPromise,r=await i,await e(r)}catch(i){if(r)r.close(),s&&this.dbPromise===s&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===s){const o=this.dbPromise;this.dbPromise=null;try{(await o).close()}catch{}}if(i instanceof Error&&i.message===Ve||t++>gc)throw i}}}async initializeServiceWorkerMessaging(){return ds()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Et._getInstance(pc()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var t,r;if(this.activeServiceWorker=await uc(),!this.activeServiceWorker)return;this.sender=new lc(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(t=e[0])!=null&&t.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||hc()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){this._lastProbeTimedOut=!1;try{return indexedDB?(await this._withRetries(async e=>{await Zn(e,gt,"1",Qn),await er(e,gt,Qn)}),!0):!1}catch(e){this._lastProbeTimedOut=e instanceof Error&&e.message===Ve}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Zn(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){try{const t=await this._withRetries(r=>vc(r,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===Ve&&this.localCache[e]!=null)return this.localCache[e];throw t}}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>er(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){if(this.isClosing)return[];try{const e=await this._withRetries(s=>{const i=Tt(s,!1).getAll();return new Ye(i).toPromise()});if(this.isClosing)return[];if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),t.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}catch(e){return this.isClosing||st(`Firebase Auth cross-tab polling failed with error: ${e}`),[]}}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),mc)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.startPolling(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopPolling(),this.unregisterLifecycleListeners())}}fs.type="LOCAL";const wc=fs;new Ge(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ms(n,e){return e?Z(e):(m(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bn extends pn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return De(e,this._buildIdpRequest())}_linkToIdToken(e,t){return De(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return De(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function yc(n){return ss(n.auth,new bn(n),n.bypassAuthState)}function _c(n){const{auth:e,user:t}=n;return m(t,e,"internal-error"),Ko(t,new bn(n),n.bypassAuthState)}async function Ec(n){const{auth:e,user:t}=n;return m(t,e,"internal-error"),Go(t,new bn(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gs{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(r){this.pendingPromise&&this.reject(r)}})}async onAuthEvent(e){if(!this.pendingPromise)return;const{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:a,type:o}=e;if(a){this.reject(a);return}const c={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(o)(c))}catch(l){this.reject(l)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return yc;case"linkViaPopup":case"linkViaRedirect":return Ec;case"reauthViaPopup":case"reauthViaRedirect":return _c;default:M(this.auth,"internal-error")}}resolve(e){ne(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){ne(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ic=new Ge(2e3,1e4);async function Tc(n,e,t){if(O(n.app))return Promise.reject(z(n,"operation-not-supported-in-this-environment"));const r=se(n);Za(n,e,mn);const s=ms(r,t);return new be(r,"signInViaPopup",e,s).executeNotNull()}class be extends gs{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,be.currentPopupAction&&be.currentPopupAction.cancel(),be.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return m(e,this.auth,"internal-error"),e}async onExecution(){ne(this.filter.length===1,"Popup operations only handle one event");const e=gn();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(z(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(z(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,be.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if((r=(t=this.authWindow)==null?void 0:t.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(z(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Ic.get())};e()}}be.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xc="pendingRedirect",ot=new Map;class kc extends gs{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=ot.get(this.auth._key());if(!e){try{const r=await Ac(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}ot.set(this.auth._key(),e)}return this.bypassAuthState||ot.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Ac(n,e){const t=Pc(e),r=Cc(n);if(!await r._isAvailable())return!1;const s=await r._get(t)==="true";return await r._remove(t),s}function Sc(n,e){ot.set(n._key(),e)}function Cc(n){return Z(n._redirectPersistence)}function Pc(n){return at(xc,n.config.apiKey,n.name)}async function Rc(n,e,t=!1){if(O(n.app))return Promise.reject(ee(n));const r=se(n),s=ms(r,e),a=await new kc(r,s,t).execute();return a&&!t&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dc=10*60*1e3;class Oc{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Nc(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!bs(e)){const s=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";t.onError(z(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Dc&&this.cachedEventUids.clear(),this.cachedEventUids.has(tr(e))}saveEventToCache(e){this.cachedEventUids.add(tr(e)),this.lastProcessedEventTime=Date.now()}}function tr(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function bs({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function Nc(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return bs(n);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Mc(n,e={}){return q(n,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lc=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Fc=/^https?/;async function zc(n){if(n.config.emulator)return;const{authorizedDomains:e}=await Mc(n);for(const t of e)try{if(Bc(t))return}catch{}M(n,"unauthorized-domain")}function Bc(n){const e=Qt(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const a=new URL(n);return a.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===r}if(!Fc.test(t))return!1;if(Lc.test(n))return r===n;const s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Uc=new Ge(3e4,6e4);function nr(){const n=V().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function $c(n){return new Promise((e,t)=>{var s,i,a;function r(){nr(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{nr(),t(z(n,"network-request-failed"))},timeout:Uc.get()})}if((i=(s=V().gapi)==null?void 0:s.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((a=V().gapi)!=null&&a.load)r();else{const o=So("iframefcb");return V()[o]=()=>{gapi.load?r():t(z(n,"network-request-failed"))},es(`${Ao()}?onload=${o}`).catch(c=>t(c))}}).catch(e=>{throw ct=null,e})}let ct=null;function Vc(n){return ct=ct||$c(n),ct}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jc=new Ge(5e3,15e3),Hc="__/auth/iframe",Wc="emulator/auth/iframe",qc={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Gc=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Kc(n){const e=n.config;m(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?dn(e,Wc):`https://${n.config.authDomain}/${Hc}`,r={apiKey:e.apiKey,appName:n.name,v:qe},s=Gc.get(n.config.apiHost);s&&(r.eid=s);const i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${We(r).slice(1)}`}async function Jc(n){const e=await Vc(n),t=V().gapi;return m(t,n,"internal-error"),e.open({where:document.body,url:Kc(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:qc,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const a=z(n,"network-request-failed"),o=V().setTimeout(()=>{i(a)},jc.get());function c(){V().clearTimeout(o),s(r)}r.ping(c).then(c,()=>{i(a)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yc={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Xc=500,Qc=600,Zc="_blank",el="http://localhost";class rr{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function tl(n,e,t,r=Xc,s=Qc){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString();let o="";const c={...Yc,width:r.toString(),height:s.toString(),top:i,left:a},l=k().toLowerCase();t&&(o=Gr(l)?Zc:t),Wr(l)&&(e=e||el,c.scrollbars="yes");const u=Object.entries(c).reduce((f,[g,_])=>`${f}${g}=${_},`,"");if(vo(l)&&o!=="_self")return nl(e||"",o),new rr(null);const p=window.open(e||"",o,u);m(p,n,"popup-blocked");try{p.focus()}catch{}return new rr(p)}function nl(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rl="__/auth/handler",sl="emulator/auth/handler",il=encodeURIComponent("fac");async function sr(n,e,t,r,s,i){m(n.config.authDomain,n,"auth-domain-config-required"),m(n.config.apiKey,n,"invalid-api-key");const a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:qe,eventId:s};if(e instanceof mn){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",Oi(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[u,p]of Object.entries({}))a[u]=p}if(e instanceof Je){const u=e.getScopes().filter(p=>p!=="");u.length>0&&(a.scopes=u.join(","))}n.tenantId&&(a.tid=n.tenantId);const o=a;for(const u of Object.keys(o))o[u]===void 0&&delete o[u];const c=await n._getAppCheckToken(),l=c?`#${il}=${encodeURIComponent(c)}`:"";return`${al(n)}?${We(o).slice(1)}${l}`}function al({config:n}){return n.emulator?dn(n,sl):`https://${n.authDomain}/${rl}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vt="webStorageSupport";class ol{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=ls,this._completeRedirectFn=Rc,this._overrideRedirectResult=Sc}async _openPopup(e,t,r,s){var a;ne((a=this.eventManagers[e._key()])==null?void 0:a.manager,"_initialize() not called before _openPopup()");const i=await sr(e,t,r,Qt(),s);return tl(e,i,gn())}async _openRedirect(e,t,r,s){await this._originValidation(e);const i=await sr(e,t,r,Qt(),s);return dc(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(ne(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await Jc(e),r=new Oc(e);return t.register("authEvent",s=>(m(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Vt,{type:Vt},s=>{var a;const i=(a=s==null?void 0:s[0])==null?void 0:a[Vt];i!==void 0&&t(!!i),M(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=zc(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Qr()||qr()||hn()}}const cl=ol;var ir="@firebase/auth",ar="1.13.11";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ll{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){m(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dl(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function ul(n){te(new j("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:o}=r.options;m(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:a,authDomain:o,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Zr(n)},l=new To(r,s,i,c);return Oo(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),te(new j("auth-internal",e=>{const t=se(e.getProvider("auth").getImmediate());return(r=>new ll(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),$(ir,ar,dl(n)),$(ir,ar,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hl(){var n;return((n=document.getElementsByTagName("head"))==null?void 0:n[0])??document}function pl(n){return new Promise((e,t)=>{const r=document.createElement("script");try{Lr(r,n)}catch(s){t(s);return}r.onload=e,r.onerror=s=>{const i=z("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",hl().appendChild(r)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fl=5*60,ml=Tr("authIdTokenMaxAge")||fl;let or=null;const gl=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>ml)return;const s=t==null?void 0:t.token;or!==s&&(or=s,await fetch(n,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function bl(n=Rr()){const e=Me(n,"auth");if(e.isInitialized())return e.getImmediate();const t=Do(n,{popupRedirectResolver:cl,persistence:[wc,oc,ls]}),r=Tr("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const a=gl(i.toString());nc(t,a,()=>a(t.currentUser)),tc(t,o=>a(o))}}const s=ki("auth");return s&&No(t,`http://${s}`),t}xo({loadJS:pl,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});ul("Browser");var vl="firebase",wl="13.4.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */$(vl,wl,"app");const vs="@firebase/installations",vn="0.6.24";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ws=1e4,ys=`w:${vn}`,_s="FIS_v2",yl="https://firebaseinstallations.googleapis.com/v1",_l=60*60*1e3,El="installations",Il="Installations";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tl={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},Ie=new xe(El,Il,Tl);function Es(n){return n instanceof W&&n.code.includes("request-failed")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Is({projectId:n}){return`${yl}/projects/${n}/installations`}function Ts(n){return{token:n.token,requestStatus:2,expiresIn:kl(n.expiresIn),creationTime:Date.now()}}async function xs(n,e){const r=(await e.json()).error;return Ie.create("request-failed",{requestName:n,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function ks({apiKey:n}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":n})}function xl(n,{refreshToken:e}){const t=ks(n);return t.append("Authorization",Al(e)),t}async function As(n){const e=await n();return e.status>=500&&e.status<600?n():e}function kl(n){return Number(n.replace("s","000"))}function Al(n){return`${_s} ${n}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Sl({appConfig:n,heartbeatServiceProvider:e},{fid:t}){const r=Is(n),s=ks(n),i=e.getImmediate({optional:!0});if(i){const l=await i.getHeartbeatsHeader();l&&s.append("x-firebase-client",l)}const a={fid:t,authVersion:_s,appId:n.appId,sdkVersion:ys},o={method:"POST",headers:s,body:JSON.stringify(a)},c=await As(()=>fetch(r,o));if(c.ok){const l=await c.json();return{fid:l.fid||t,registrationStatus:2,refreshToken:l.refreshToken,authToken:Ts(l.authToken)}}else throw await xs("Create Installation",c)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ss(n){return new Promise(e=>{setTimeout(e,n)})}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cl(n){return btoa(String.fromCharCode(...n)).replace(/\+/g,"-").replace(/\//g,"_")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pl=/^[cdef][\w-]{21}$/,en="";function Rl(){try{const n=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(n),n[0]=112+n[0]%16;const t=Dl(n);return Pl.test(t)?t:en}catch{return en}}function Dl(n){return Cl(n).substr(0,22)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xt(n){return`${n.appName}!${n.appId}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cs=new Map;function Ps(n,e){const t=xt(n);Rs(t,e),Ol(t,e)}function Rs(n,e){const t=Cs.get(n);if(t)for(const r of t)r(e)}function Ol(n,e){const t=Nl();t&&t.postMessage({key:n,fid:e}),Ml()}let ve=null;function Nl(){return!ve&&"BroadcastChannel"in self&&(ve=new BroadcastChannel("[Firebase] FID Change"),ve.onmessage=n=>{Rs(n.data.key,n.data.fid)}),ve}function Ml(){Cs.size===0&&ve&&(ve.close(),ve=null)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ll="firebase-installations-database",Fl=1,Te="firebase-installations-store";let jt=null;function wn(){return jt||(jt=Cr(Ll,Fl,{upgrade:(n,e)=>{switch(e){case 0:n.createObjectStore(Te)}}})),jt}async function vt(n,e){const t=xt(n),s=(await wn()).transaction(Te,"readwrite"),i=s.objectStore(Te),a=await i.get(t);return await i.put(e,t),await s.done,(!a||a.fid!==e.fid)&&Ps(n,e.fid),e}async function Ds(n){const e=xt(n),r=(await wn()).transaction(Te,"readwrite");await r.objectStore(Te).delete(e),await r.done}async function kt(n,e){const t=xt(n),s=(await wn()).transaction(Te,"readwrite"),i=s.objectStore(Te),a=await i.get(t),o=e(a);return o===void 0?await i.delete(t):await i.put(o,t),await s.done,o&&(!a||a.fid!==o.fid)&&Ps(n,o.fid),o}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yn(n){let e;const t=await kt(n.appConfig,r=>{const s=zl(r),i=Bl(n,s);return e=i.registrationPromise,i.installationEntry});return t.fid===en?{installationEntry:await e}:{installationEntry:t,registrationPromise:e}}function zl(n){const e=n||{fid:Rl(),registrationStatus:0};return Os(e)}function Bl(n,e){if(e.registrationStatus===0){if(!navigator.onLine){const s=Promise.reject(Ie.create("app-offline"));return{installationEntry:e,registrationPromise:s}}const t={fid:e.fid,registrationStatus:1,registrationTime:Date.now()},r=Ul(n,t);return{installationEntry:t,registrationPromise:r}}else return e.registrationStatus===1?{installationEntry:e,registrationPromise:$l(n)}:{installationEntry:e}}async function Ul(n,e){try{const t=await Sl(n,e);return vt(n.appConfig,t)}catch(t){throw Es(t)&&t.customData.serverCode===409?await Ds(n.appConfig):await vt(n.appConfig,{fid:e.fid,registrationStatus:0}),t}}async function $l(n){let e=await cr(n.appConfig);for(;e.registrationStatus===1;)await Ss(100),e=await cr(n.appConfig);if(e.registrationStatus===0){const{installationEntry:t,registrationPromise:r}=await yn(n);return r||t}return e}function cr(n){return kt(n,e=>{if(!e)throw Ie.create("installation-not-found");return Os(e)})}function Os(n){return Vl(n)?{fid:n.fid,registrationStatus:0}:n}function Vl(n){return n.registrationStatus===1&&n.registrationTime+ws<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function jl({appConfig:n,heartbeatServiceProvider:e},t){const r=Hl(n,t),s=xl(n,t),i=e.getImmediate({optional:!0});if(i){const l=await i.getHeartbeatsHeader();l&&s.append("x-firebase-client",l)}const a={installation:{sdkVersion:ys,appId:n.appId}},o={method:"POST",headers:s,body:JSON.stringify(a)},c=await As(()=>fetch(r,o));if(c.ok){const l=await c.json();return Ts(l)}else throw await xs("Generate Auth Token",c)}function Hl(n,{fid:e}){return`${Is(n)}/${e}/authTokens:generate`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _n(n,e=!1){let t;const r=await kt(n.appConfig,i=>{if(!Ns(i))throw Ie.create("not-registered");const a=i.authToken;if(!e&&Gl(a))return i;if(a.requestStatus===1)return t=Wl(n,e),i;{if(!navigator.onLine)throw Ie.create("app-offline");const o=Jl(i);return t=ql(n,o),o}});return t?await t:r.authToken}async function Wl(n,e){let t=await lr(n.appConfig);for(;t.authToken.requestStatus===1;)await Ss(100),t=await lr(n.appConfig);const r=t.authToken;return r.requestStatus===0?_n(n,e):r}function lr(n){return kt(n,e=>{if(!Ns(e))throw Ie.create("not-registered");const t=e.authToken;return Yl(t)?{...e,authToken:{requestStatus:0}}:e})}async function ql(n,e){try{const t=await jl(n,e),r={...e,authToken:t};return await vt(n.appConfig,r),t}catch(t){if(Es(t)&&(t.customData.serverCode===401||t.customData.serverCode===404))await Ds(n.appConfig);else{const r={...e,authToken:{requestStatus:0}};await vt(n.appConfig,r)}throw t}}function Ns(n){return n!==void 0&&n.registrationStatus===2}function Gl(n){return n.requestStatus===2&&!Kl(n)}function Kl(n){const e=Date.now();return e<n.creationTime||n.creationTime+n.expiresIn<e+_l}function Jl(n){const e={requestStatus:1,requestTime:Date.now()};return{...n,authToken:e}}function Yl(n){return n.requestStatus===1&&n.requestTime+ws<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xl(n){const e=n,{installationEntry:t,registrationPromise:r}=await yn(e);return r?r.catch(console.error):_n(e).catch(console.error),t.fid}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ql(n,e=!1){const t=n;return await Zl(t),(await _n(t,e)).token}async function Zl(n){const{registrationPromise:e}=await yn(n);e&&await e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ed(n){if(!n||!n.options)throw Ht("App Configuration");if(!n.name)throw Ht("App Name");const e=["projectId","apiKey","appId"];for(const t of e)if(!n.options[t])throw Ht(t);return{appName:n.name,projectId:n.options.projectId,apiKey:n.options.apiKey,appId:n.options.appId}}function Ht(n){return Ie.create("missing-app-config-values",{valueName:n})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ms="installations",td="installations-internal",nd=n=>{const e=n.getProvider("app").getImmediate(),t=ed(e),r=Me(e,"heartbeat");return{app:e,appConfig:t,heartbeatServiceProvider:r,_delete:()=>Promise.resolve()}},rd=n=>{const e=n.getProvider("app").getImmediate(),t=Me(e,Ms).getImmediate();return{getId:()=>Xl(t),getToken:s=>Ql(t,s)}};function sd(){te(new j(Ms,nd,"PUBLIC")),te(new j(td,rd,"PRIVATE"))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */sd();$(vs,vn);$(vs,vn,"esm2020");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wt="analytics",id="firebase_id",ad="origin",od=60*1e3,cd="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",Ls="https://www.googletagmanager.com/gtag/js";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const A=new on("@firebase/analytics");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fs(n){return Promise.all(n.map(e=>e.catch(t=>t)))}function ld(n,e){const t=document.createElement("script");Lr(t,`${Ls}?l=${n}&id=${e}`),t.async=!0,document.head.appendChild(t)}function dd(n){let e=[];return Array.isArray(window[n])?e=window[n]:window[n]=e,e}async function ud(n,e,t,r,s,i){const a=r[s];try{if(a)await e[a];else{const c=(await Fs(t)).find(l=>l.measurementId===s);c&&await e[c.appId]}}catch(o){A.error(o)}n("config",s,i)}async function hd(n,e,t,r,s){try{let i=[];if(s&&s.send_to){let a=s.send_to;Array.isArray(a)||(a=[a]);const o=await Fs(t);for(const c of a){const l=o.find(p=>p.measurementId===c),u=l&&e[l.appId];if(u)i.push(u);else{i=[];break}}}i.length===0&&(i=Object.values(e)),await Promise.all(i),n("event",r,s||{})}catch(i){A.error(i)}}function pd(n,e,t,r){async function s(i,...a){try{if(i==="event"){const[o,c]=a;await hd(n,e,t,o,c)}else if(i==="config"){const[o,c]=a;await ud(n,e,t,r,o,c)}else if(i==="consent"){const[o,c]=a;n("consent",o,c)}else if(i==="get"){const[o,c,l]=a;n("get",o,c,l)}else if(i==="set"){const[o]=a;n("set",o)}else n(i,...a)}catch(o){A.error(o)}}return s}function fd(n,e,t,r,s){let i=function(...a){window[r].push(arguments)};return window[s]&&typeof window[s]=="function"&&(i=window[s]),window[s]=pd(i,n,e,t),{gtagCore:i,wrappedGtag:window[s]}}function md(n){const e=window.document.getElementsByTagName("script");for(const t of Object.values(e))if(t.src&&t.src.includes(Ls)&&t.src.includes(n))return t;return null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gd={"already-exists":"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.","already-initialized":"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.","already-initialized-settings":"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.","interop-component-reg-failed":"Firebase Analytics Interop Component failed to instantiate: {$reason}","invalid-analytics-context":"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","indexeddb-unavailable":"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","config-fetch-failed":"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}","no-api-key":'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',"no-app-id":'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',"no-client-id":'The "client_id" field is empty.'},N=new xe("analytics","Analytics",gd);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bd=30,vd=1e3;class wd{constructor(e={},t=vd){this.throttleMetadata=e,this.intervalMillis=t}getThrottleMetadata(e){return this.throttleMetadata[e]}setThrottleMetadata(e,t){this.throttleMetadata[e]=t}deleteThrottleMetadata(e){delete this.throttleMetadata[e]}}const zs=new wd;function yd(n){return new Headers({Accept:"application/json","x-goog-api-key":n})}async function _d(n){var a;const{appId:e,apiKey:t}=n,r={method:"GET",headers:yd(t)},s=cd.replace("{app-id}",e),i=await fetch(s,r);if(i.status!==200&&i.status!==304){let o="";try{const c=await i.json();(a=c.error)!=null&&a.message&&(o=c.error.message)}catch{}throw N.create("config-fetch-failed",{httpStatus:i.status,responseMessage:o})}return i.json()}async function Ed(n,e=zs,t){const{appId:r,apiKey:s,measurementId:i}=n.options;if(!r)throw N.create("no-app-id");if(!s){if(i)return{measurementId:i,appId:r};throw N.create("no-api-key")}const a=e.getThrottleMetadata(r)||{backoffCount:0,throttleEndTimeMillis:Date.now()},o=new xd;return setTimeout(async()=>{o.abort()},od),Bs({appId:r,apiKey:s,measurementId:i},a,o,e)}async function Bs(n,{throttleEndTimeMillis:e,backoffCount:t},r,s=zs){var o;const{appId:i,measurementId:a}=n;try{await Id(r,e)}catch(c){if(a)return A.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${a} provided in the "measurementId" field in the local Firebase config. [${c==null?void 0:c.message}]`),{appId:i,measurementId:a};throw c}try{const c=await _d(n);return s.deleteThrottleMetadata(i),c}catch(c){const l=c;if(!Td(l)){if(s.deleteThrottleMetadata(i),a)return A.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${a} provided in the "measurementId" field in the local Firebase config. [${l==null?void 0:l.message}]`),{appId:i,measurementId:a};throw c}const u=Number((o=l==null?void 0:l.customData)==null?void 0:o.httpStatus)===503?Dn(t,s.intervalMillis,bd):Dn(t,s.intervalMillis),p={throttleEndTimeMillis:Date.now()+u,backoffCount:t+1};return s.setThrottleMetadata(i,p),A.debug(`Calling attemptFetch again in ${u} millis`),Bs(n,p,r,s)}}function Id(n,e){return new Promise((t,r)=>{const s=Math.max(e-Date.now(),0),i=setTimeout(t,s);n.addEventListener(()=>{clearTimeout(i),r(N.create("fetch-throttle",{throttleEndTimeMillis:e}))})})}function Td(n){if(!(n instanceof W)||!n.customData)return!1;const e=Number(n.customData.httpStatus);return e===429||e===500||e===503||e===504}class xd{constructor(){this.listeners=[]}addEventListener(e){this.listeners.push(e)}abort(){this.listeners.forEach(e=>e())}}async function kd(n,e,t,r,s){if(s&&s.global){n("event",t,r);return}else{const i=await e,a={...r,send_to:i};n("event",t,a)}}async function Ad(n,e,t,r){if(r&&r.global){const s={};for(const i of Object.keys(t))s[`user_properties.${i}`]=t[i];return n("set",s),Promise.resolve()}else{const s=await e;n("config",s,{update:!0,user_properties:t})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Sd(){if(rn())try{await sn()}catch(n){return A.warn(N.create("indexeddb-unavailable",{errorInfo:n==null?void 0:n.toString()}).message),!1}else return A.warn(N.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;return!0}async function Cd(n,e,t,r,s,i,a){const o=Ed(n);o.then(f=>{t[f.measurementId]=f.appId,n.options.measurementId&&f.measurementId!==n.options.measurementId&&A.warn(`The measurement ID in the local Firebase config (${n.options.measurementId}) does not match the measurement ID fetched from the server (${f.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)}).catch(f=>A.error(f)),e.push(o);const c=Sd().then(f=>{if(f)return r.getId()}),[l,u]=await Promise.all([o,c]);md(i)||ld(i,l.measurementId),s("js",new Date);const p=(a==null?void 0:a.config)??{};return p[ad]="firebase",p.update=!0,u!=null&&(p[id]=u),s("config",l.measurementId,p),l.measurementId}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pd{constructor(e){this.app=e}_delete(){return delete Oe[this.app.options.appId],Promise.resolve()}}let Oe={},dr=[];const ur={};let Wt="dataLayer",Rd="gtag",hr,En,pr=!1;function Dd(){const n=[];if(nn()&&n.push("This is a browser extension environment."),kr()||n.push("Cookies are not available."),n.length>0){const e=n.map((r,s)=>`(${s+1}) ${r}`).join(" "),t=N.create("invalid-analytics-context",{errorInfo:e});A.warn(t.message)}}function Od(n,e,t){Dd();const r=n.options.appId;if(!r)throw N.create("no-app-id");if(!n.options.apiKey)if(n.options.measurementId)A.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${n.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);else throw N.create("no-api-key");if(Oe[r]!=null)throw N.create("already-exists",{id:r});if(!pr){dd(Wt);const{wrappedGtag:i,gtagCore:a}=fd(Oe,dr,ur,Wt,Rd);En=i,hr=a,pr=!0}return Oe[r]=Cd(n,dr,ur,e,hr,Wt,t),new Pd(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nd(n=Rr()){n=C(n);const e=Me(n,wt);return e.isInitialized()?e.getImmediate():Md(n)}function Md(n,e={}){const t=Me(n,wt);if(t.isInitialized()){const s=t.getImmediate();if(ye(e,t.getOptions()))return s;throw N.create("already-initialized")}return t.initialize({options:e})}async function Ld(){if(nn()||!kr()||!rn())return!1;try{return await sn()}catch{return!1}}function Fd(n,e,t){n=C(n),Ad(En,Oe[n.app.options.appId],e,t).catch(r=>A.error(r))}function zd(n,e,t,r){n=C(n),kd(En,Oe[n.app.options.appId],e,t,r).catch(s=>A.error(s))}const fr="@firebase/analytics",mr="0.10.26";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bd(){te(new j(wt,(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("installations-internal").getImmediate();return Od(r,s,t)},"PUBLIC")),te(new j("analytics-internal",n,"PRIVATE")),$(fr,mr),$(fr,mr,"esm2020");function n(e){try{const t=e.getProvider(wt).getImmediate();return{logEvent:(r,s,i)=>zd(t,r,s,i),setUserProperties:(r,s)=>Fd(t,r,s)}}catch(t){throw N.create("interop-component-reg-failed",{reason:t})}}}Bd();const Ud={apiKey:"AIzaSyDGMyRRKStK_-LgXmjPkECM1tChgDQ88Kc",authDomain:"farnesyl-c181f.firebaseapp.com",projectId:"farnesyl-c181f",storageBucket:"farnesyl-c181f.firebasestorage.app",messagingSenderId:"379448208224",appId:"1:379448208224:web:533996db1a371db3938c05",measurementId:"G-CBPJNSWXRP"},Us=Pr(Ud),fe=bl(Us);Ld().then(n=>{n&&Nd(Us)}).catch(()=>{});const $d={"auth/invalid-email":"That email address looks invalid.","auth/missing-password":"Please enter your password.","auth/weak-password":"Password must be at least 6 characters.","auth/email-already-in-use":"An account with this email already exists.","auth/user-not-found":"Incorrect email or password.","auth/wrong-password":"Incorrect email or password.","auth/invalid-credential":"Incorrect email or password.","auth/too-many-requests":"Too many attempts. Please try again later.","auth/network-request-failed":"Network error. Check your connection.","auth/popup-closed-by-user":"Sign-in was cancelled.","auth/cancelled-popup-request":"Sign-in was cancelled.","auth/popup-blocked":"Popup blocked. Allow popups and try again.","auth/operation-not-allowed":"This sign-in method is not enabled in Firebase.","auth/unauthorized-domain":"This domain is not authorised in Firebase."},gr=n=>$d[n&&n.code]||"Something went wrong. Please try again.";function Vd(n="#C8FF4D"){let e=null,t="login";const r=`:host{display:inline-block}button{font:500 13px 'Inter Tight',sans-serif;color:#1E1A15;background:none;border:1px solid rgba(30,26,21,.28);border-radius:999px;height:38px;padding:0 16px;cursor:pointer;transition:border-color .3s,color .3s}button:hover{border-color:${n};color:${n}}button:focus-visible{outline:2px solid ${n};outline-offset:3px}`,s=new Set;class i extends HTMLElement{connectedCallback(){if(!this.shadowRoot){const y=this.attachShadow({mode:"open"});y.innerHTML=`<style>${r}</style><button type="button"></button>`,y.querySelector("button").addEventListener("click",()=>e?sc(fe):g("login"))}s.add(this),this.render()}disconnectedCallback(){s.delete(this)}render(){const y=this.shadowRoot&&this.shadowRoot.querySelector("button");y&&(y.textContent=e?`Sign out (${(e.displayName||e.email||"You").split(/[\s@]/)[0]})`:"Sign in",y.title=e?"Signed in as "+(e.email||e.displayName):"Sign in or create an account")}}customElements.get("lt-auth")||customElements.define("lt-auth",i);const a=document.createElement("div");a.hidden=!0,a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-labelledby","lt-auth-title"),a.innerHTML=`
<style>
#lt-auth{position:fixed;inset:0;z-index:200;display:grid;place-items:center;padding:20px;background:rgba(6,7,8,.78);backdrop-filter:blur(6px);font-family:'Inter Tight',sans-serif;color:#EDEBE6}
#lt-auth .box{width:min(420px,100%);background:#141516;border:1px solid rgba(237,235,230,.18);padding:32px;display:flex;flex-direction:column;gap:14px;position:relative}
#lt-auth h2{margin:0;font-family:'Fraunces',Georgia,serif;font-weight:300;font-size:28px;letter-spacing:-.01em}
#lt-auth label{display:flex;flex-direction:column;gap:6px;font-family:'Inter Tight',sans-serif;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#A9A69F}
#lt-auth input{font:inherit;font-size:15px;letter-spacing:0;text-transform:none;color:#EDEBE6;background:#0C0D0E;border:1px solid rgba(237,235,230,.25);padding:12px}
#lt-auth input:focus{border-color:${n};outline:none}
#lt-auth .pri{background:${n};color:#0C0D0E;border:0;padding:14px;font:600 14px 'Inter Tight',sans-serif;cursor:pointer}
#lt-auth .pri:disabled,#lt-auth .goog:disabled{opacity:.5;cursor:wait}
#lt-auth .goog{background:none;color:#EDEBE6;border:1px solid rgba(237,235,230,.35);padding:13px;font:500 14px 'Inter Tight',sans-serif;cursor:pointer}
#lt-auth .lnk{background:none;border:0;color:#A9A69F;font:inherit;font-size:13px;cursor:pointer;text-decoration:underline;padding:0;text-align:left}
#lt-auth .lnk:hover{color:${n}}
#lt-auth .x{position:absolute;top:10px;right:14px;background:none;border:0;color:#A9A69F;font-size:24px;cursor:pointer}
#lt-auth .err{color:#ff7b6b;font-size:13px}#lt-auth .ok{color:${n};font-size:13px}
#lt-auth .row{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
</style>
<div id="lt-auth"><form class="box" novalidate>
<button type="button" class="x" aria-label="Close">&times;</button>
<h2 id="lt-auth-title"></h2>
<label data-f="name">Name<input name="name" type="text" autocomplete="name"></label>
<label>Email<input name="email" type="email" autocomplete="email" required></label>
<label data-f="pw">Password<input name="password" type="password" autocomplete="current-password" minlength="6"></label>
<div class="err" role="alert"></div><div class="ok" role="status"></div>
<button type="submit" class="pri"></button>
<button type="button" class="goog" data-f="google">Continue with Google</button>
<div class="row"><button type="button" class="lnk" data-a="toggle"></button><button type="button" class="lnk" data-a="reset" data-f="forgot">Forgot password?</button></div>
</form></div>`,document.body.appendChild(a);const o=b=>a.querySelector(b),c=o("form"),l=o("#lt-auth"),u=(b,y)=>a.querySelectorAll(b).forEach(x=>x.style.display=y?"":"none");let p=null;function f(b){t=b,o("#lt-auth-title").textContent={login:"Sign in",signup:"Create account",reset:"Reset password"}[b],o(".pri").textContent={login:"Sign in",signup:"Create account",reset:"Send reset link"}[b],o("[data-a=toggle]").textContent=b==="login"?"New here? Create an account":"Back to sign in",u("[data-f=name]",b==="signup"),u("[data-f=pw]",b!=="reset"),u("[data-f=google]",b!=="reset"),u("[data-f=forgot]",b==="login"),c.password.autocomplete=b==="signup"?"new-password":"current-password",o(".err").textContent="",o(".ok").textContent=""}function g(b){p=document.activeElement,f(b),a.hidden=!1,c.email.focus()}function _(){a.hidden=!0,c.reset(),p&&p.focus&&p.focus()}const T=b=>a.querySelectorAll(".pri,.goog").forEach(y=>y.disabled=b);l.addEventListener("mousedown",b=>{b.target===l&&_()}),o(".x").addEventListener("click",_),document.addEventListener("keydown",b=>{b.key==="Escape"&&!a.hidden&&_()}),o("[data-a=toggle]").addEventListener("click",()=>f(t==="login"?"signup":"login")),o("[data-a=reset]").addEventListener("click",()=>f("reset"));async function P(b){o(".err").textContent="",o(".ok").textContent="",T(!0);try{await b()}catch(y){o(".err").textContent=gr(y)}finally{T(!1)}}c.addEventListener("submit",b=>{b.preventDefault();const y=c.email.value.trim(),x=c.password.value,L=c.name.value.trim();if(!y){o(".err").textContent=gr({code:"auth/invalid-email"});return}P(async()=>{if(t==="reset")await Yo(fe,y),o(".ok").textContent="If an account exists, a reset link has been sent.";else if(t==="signup"){const B=await Xo(fe,y,x);L&&await ec(B.user,{displayName:L}),e=fe.currentUser,s.forEach(At=>At.render()),_()}else await Qo(fe,y,x),_()})}),o(".goog").addEventListener("click",()=>P(async()=>{await Tc(fe,new Y),_()})),rc(fe,b=>{e=b,s.forEach(y=>y.render()),document.documentElement.toggleAttribute("data-signed-in",!!b),window.dispatchEvent(new CustomEvent("lt-auth",{detail:{user:b}}))})}const $s={accent:"#B8742A"},Vs=document.createElement("template");Vs.innerHTML=di;fi(bi,Vs,document.getElementById("app"),$s);Vd($s.accent);
