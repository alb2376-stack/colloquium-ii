{
  // ---------- data (linger index v3) ----------
  // Central Harlem (CD 10) and Midtown (CD 5), each scored 0–100 within its own district
  const DH = [{"n":"Harlem River Dr & Harlem River Dvwy","v":0,"i":0,"f":9},{"n":"Frederick Douglass Blvd & Harlem River Dr","v":2,"i":1,"f":8},{"n":"Harlem River Dvwy & Edgecombe Ave","v":3,"i":2,"f":5},{"n":"W 155 St & Bradhurst Ave","v":10,"i":8,"f":23},{"n":"Harlem River Dr & Frederick Douglass Blvd","v":6,"i":5,"f":28},{"n":"W 154 St & Bradhurst Ave","v":24,"i":20,"f":29},{"n":"Frederick Douglass Blvd & W 155 St","v":11,"i":12,"f":50},{"n":"W 151 St & Bradhurst Ave","v":31,"i":29,"f":39},{"n":"Macombs Pl & W 152 St","v":18,"i":20,"f":52},{"n":"Adam Clayton Powell Jr Blvd & W 153 St","v":5,"i":6,"f":59},{"n":"W 148 St & Bradhurst Ave","v":26,"i":29,"f":52},{"n":"Frederick Douglass Blvd & Macombs Pl","v":20,"i":23,"f":55},{"n":"W 151 St & Adam Clayton Powell Jr Blvd","v":7,"i":11,"f":68},{"n":"W 146 St & Bradhurst Ave","v":26,"i":27,"f":45},{"n":"Frederick Douglass Blvd & W 147 St","v":24,"i":32,"f":61},{"n":"Adam Clayton Powell Jr Blvd & W 148 St","v":16,"i":22,"f":64},{"n":"Adam Clayton Powell Jr Blvd & W 150 St","v":7,"i":8,"f":54},{"n":"W 144 St & Frederick Douglass Blvd","v":25,"i":37,"f":66},{"n":"Adam Clayton Powell Jr Blvd & W 146 St","v":21,"i":34,"f":70},{"n":"W 147 St & Esplanade Gardens Plaza","v":13,"i":17,"f":60},{"n":"Frederick Douglass Blvd & W 142 St","v":31,"i":33,"f":50},{"n":"Adam Clayton Powell Jr Blvd & W 143 St","v":37,"i":48,"f":60},{"n":"W 144 St & Lenox Ave","v":22,"i":31,"f":65},{"n":"Esplanade Gardens Plaza & W 146 St","v":7,"i":8,"f":51},{"n":"W 141 St & Edgecombe Ave","v":31,"i":24,"f":27},{"n":"W 138 St & Edgecombe Ave","v":49,"i":39,"f":29},{"n":"W 139 St & Frederick Douglass Blvd","v":50,"i":47,"f":40},{"n":"Adam Clayton Powell Jr Blvd & W 141 St","v":51,"i":62,"f":57},{"n":"W 142 St & W 141 St","v":48,"i":57,"f":55},{"n":"W 143 St & Lenox Ave","v":20,"i":23,"f":54},{"n":"5 Ave & W 143 St","v":5,"i":5,"f":35},{"n":"Frederick Douglass Blvd & W 137 St","v":79,"i":71,"f":36},{"n":"Adam Clayton Powell Jr Blvd & W 138 St","v":62,"i":78,"f":59},{"n":"W 139 St & W 140 St","v":40,"i":66,"f":72},{"n":"Lenox Ave & W 141 St","v":35,"i":37,"f":47},{"n":"Chisum Pl & W 142 St","v":12,"i":10,"f":25},{"n":"Edgecombe Ave & W 136 St","v":60,"i":48,"f":28},{"n":"Frederick Douglass Blvd & W 134 St","v":87,"i":75,"f":34},{"n":"Adam Clayton Powell Jr Blvd & W 135 St","v":84,"i":99,"f":54},{"n":"W 138 St & Adam Clayton Powell Jr Blvd","v":24,"i":80,"f":92},{"n":"Lenox Ave & W 138 St","v":20,"i":41,"f":77},{"n":"W 139 St & 5 Ave","v":15,"i":13,"f":31},{"n":"Frederick Douglass Blvd & W 132 St","v":69,"i":56,"f":29},{"n":"Adam Clayton Powell Jr Blvd & W 133 St","v":94,"i":89,"f":41},{"n":"W 134 St & W 135 St","v":52,"i":100,"f":78},{"n":"Lenox Ave & W 135 St","v":9,"i":58,"f":100},{"n":"5 Ave & W 137 St","v":15,"i":20,"f":57},{"n":"W 129 St & Frederick Douglass Blvd","v":39,"i":38,"f":43},{"n":"Adam Clayton Powell Jr Blvd & W 130 St","v":68,"i":61,"f":38},{"n":"W 133 St & Adam Clayton Powell Jr Blvd","v":94,"i":90,"f":41},{"n":"Lenox Ave & W 133 St","v":54,"i":76,"f":64},{"n":"W 134 St & Lenox Ter Place","v":26,"i":33,"f":56},{"n":"W 127 St & Frederick Douglass Blvd","v":40,"i":63,"f":69},{"n":"Adam Clayton Powell Jr Blvd & W 128 St","v":40,"i":51,"f":59},{"n":"W 129 St & Adam Clayton Powell Jr Blvd","v":82,"i":72,"f":36},{"n":"Lenox Ave & W 130 St","v":100,"i":82,"f":30},{"n":"5 Ave & W 132 St","v":61,"i":51,"f":31},{"n":"W 124 St & Frederick Douglass Blvd","v":63,"i":91,"f":65},{"n":"Adam Clayton Powell Jr Blvd & W 125 St","v":46,"i":67,"f":66},{"n":"Adam Clayton Powell Jr Blvd & W 126 St","v":61,"i":72,"f":55},{"n":"Lenox Ave & W 128 St","v":96,"i":80,"f":31},{"n":"W 129 St & 5 Ave","v":92,"i":66,"f":18},{"n":"Manhattan Ave & W 123 St","v":60,"i":60,"f":44},{"n":"Manhattan Ave & W 120 St","v":38,"i":35,"f":38},{"n":"St Nicholas Ave & Frederick Douglass Blvd","v":67,"i":72,"f":50},{"n":"W 123 St & Adam Clayton Powell Jr Blvd","v":70,"i":81,"f":54},{"n":"W 125 St & W 124 St","v":62,"i":76,"f":57},{"n":"Lenox Ave & W 125 St","v":70,"i":78,"f":52},{"n":"5 Ave & W 126 St","v":72,"i":60,"f":31},{"n":"Manhattan Ave & W 118 St","v":32,"i":31,"f":41},{"n":"W 119 St & Frederick Douglass Blvd","v":42,"i":54,"f":59},{"n":"W 120 St & Adam Clayton Powell Jr Blvd","v":59,"i":70,"f":55},{"n":"W 121 St & Adam Clayton Powell Jr Blvd","v":76,"i":72,"f":42},{"n":"W 123 St & Lenox Ave","v":74,"i":67,"f":37},{"n":"Manhattan Ave & W 115 St","v":37,"i":37,"f":44},{"n":"W 116 St & Frederick Douglass Blvd","v":40,"i":65,"f":70},{"n":"St Nicholas Ave & W 117 St","v":27,"i":67,"f":85},{"n":"W 119 St & Adam Clayton Powell Jr Blvd","v":60,"i":71,"f":55},{"n":"Lenox Ave & W 120 St","v":80,"i":64,"f":28},{"n":"W 114 St & Frederick Douglass Blvd","v":50,"i":52,"f":46},{"n":"W 115 St & Adam Clayton Powell Jr Blvd","v":27,"i":60,"f":80},{"n":"W 117 St & Adam Clayton Powell Jr Blvd","v":32,"i":65,"f":79},{"n":"Lenox Ave & W 117 St","v":63,"i":69,"f":51},{"n":"W 119 St & W 118 St","v":51,"i":45,"f":36},{"n":"W 111 St & Frederick Douglass Blvd","v":45,"i":34,"f":21},{"n":"W 112 St & W 113 St","v":38,"i":35,"f":39},{"n":"St Nicholas Ave & W 114 St","v":27,"i":35,"f":57},{"n":"Lenox Ave & W 115 St","v":38,"i":45,"f":54},{"n":"W 116 St & W 117 St","v":34,"i":35,"f":46},{"n":"W 112 St & Adam Clayton Powell Jr Blvd","v":17,"i":14,"f":32},{"n":"Lenox Ave & W 112 St","v":15,"i":15,"f":41},{"n":"W 115 St & 5 Ave","v":15,"i":14,"f":39},{"n":"Central Park N & W 112 St","v":10,"i":8,"f":29}];
  const DM = [{"n":"Broadway & W 57 St","v":17,"i":20,"f":26},{"n":"7 Ave & Central Park S","v":10,"i":11,"f":25},{"n":"Broadway & W 55 St","v":18,"i":22,"f":30},{"n":"7 Ave & W 56 St","v":12,"i":18,"f":43},{"n":"W 57 St & Ave Of The Americas","v":13,"i":19,"f":41},{"n":"Central Park S & Ave Of The Americas","v":16,"i":25,"f":46},{"n":"W 53 St & W 52 St","v":13,"i":15,"f":23},{"n":"7 Ave & W 54 St","v":13,"i":19,"f":43},{"n":"W 55 St & Ave Of The Americas","v":16,"i":32,"f":60},{"n":"Ave Of The Americas & W 56 St","v":22,"i":49,"f":64},{"n":"5 Ave & Grand Army Plz","v":15,"i":41,"f":71},{"n":"Madison Ave & E 59 St","v":8,"i":23,"f":75},{"n":"8 Ave & W 50 St","v":15,"i":17,"f":20},{"n":"7 Ave & W 51 St","v":14,"i":19,"f":33},{"n":"W 53 St & W 52 St","v":16,"i":27,"f":51},{"n":"W 53 St & Ave Of The Americas","v":23,"i":54,"f":66},{"n":"5 Ave & W 55 St","v":24,"i":65,"f":73},{"n":"Madison Ave & E 56 St","v":11,"i":40,"f":82},{"n":"Park Ave & E 57 St","v":5,"i":19,"f":81},{"n":"8 Ave & W 47 St","v":20,"i":24,"f":25},{"n":"7 Ave & W 49 St","v":21,"i":30,"f":38},{"n":"W 50 St & W 49 St","v":21,"i":30,"f":41},{"n":"Ave Of The Americas & W 51 St","v":26,"i":44,"f":49},{"n":"W 52 St & 5 Ave","v":30,"i":66,"f":63},{"n":"Madison Ave & E 54 St","v":27,"i":59,"f":63},{"n":"E 55 St & Park Ave","v":17,"i":31,"f":54},{"n":"8 Ave & W 45 St","v":18,"i":19,"f":17},{"n":"W 46 St & 7 Ave","v":25,"i":36,"f":41},{"n":"W 48 St & Ave Of The Americas","v":28,"i":43,"f":46},{"n":"W 48 St & Ave Of The Americas","v":37,"i":52,"f":39},{"n":"5 Ave & W 50 St","v":36,"i":59,"f":49},{"n":"Madison Ave & E 51 St","v":28,"i":53,"f":56},{"n":"E 52 St & Park Ave","v":21,"i":30,"f":39},{"n":"W 42 St & 8 Ave","v":26,"i":24,"f":5},{"n":"7 Ave & W 43 St","v":27,"i":30,"f":21},{"n":"Ave Of The Americas & W 45 St","v":27,"i":42,"f":45},{"n":"W 46 St & Ave Of The Americas","v":36,"i":60,"f":49},{"n":"5 Ave & E 47 St","v":40,"i":60,"f":45},{"n":"Madison Ave & E 48 St","v":26,"i":45,"f":51},{"n":"E 50 St & Park Ave","v":16,"i":25,"f":43},{"n":"8 Ave & W 40 St","v":45,"i":41,"f":2},{"n":"7 Ave & W 41 St","v":41,"i":39,"f":7},{"n":"W 42 St & Broadway","v":26,"i":33,"f":32},{"n":"Ave Of The Americas & W 43 St","v":19,"i":47,"f":69},{"n":"5 Ave & W 44 St","v":22,"i":53,"f":68},{"n":"E 46 St & Madison Ave","v":22,"i":36,"f":47},{"n":"Park Ave & E 47 St","v":18,"i":24,"f":33},{"n":"W 37 St & 8 Ave","v":48,"i":45,"f":5},{"n":"7 Ave & W 38 St","v":53,"i":50,"f":5},{"n":"W 39 St & Broadway","v":34,"i":36,"f":17},{"n":"W 41 St & Ave Of The Americas","v":16,"i":37,"f":64},{"n":"5 Ave & W 42 St","v":4,"i":45,"f":100},{"n":"E 43 St & Madison Ave","v":15,"i":34,"f":62},{"n":"E 45 St & Park Ave Viaduct","v":19,"i":21,"f":23},{"n":"W 34 St & 8 Ave","v":34,"i":35,"f":13},{"n":"W 35 St & W 36 St","v":46,"i":46,"f":12},{"n":"Broadway & W 37 St","v":36,"i":38,"f":17},{"n":"Ave Of The Americas & W 38 St","v":26,"i":34,"f":33},{"n":"E 39 St & W 39 St","v":10,"i":34,"f":78},{"n":"Madison Ave & E 41 St","v":12,"i":33,"f":71},{"n":"Park Ave & E 42 St","v":19,"i":22,"f":25},{"n":"8 Ave & W 31 St","v":25,"i":25,"f":14},{"n":"W 33 St & 7 Ave","v":28,"i":31,"f":20},{"n":"W 34 St & W 35 St","v":25,"i":32,"f":35},{"n":"W 35 St & Ave Of The Americas","v":22,"i":30,"f":37},{"n":"E 37 St & 5 Ave","v":21,"i":29,"f":37},{"n":"Madison Ave & E 38 St","v":14,"i":22,"f":46},{"n":"8 Ave & W 29 St","v":26,"i":26,"f":13},{"n":"7 Ave & W 30 St","v":23,"i":27,"f":24},{"n":"Ave Of The Americas & W 32 St","v":21,"i":28,"f":35},{"n":"W 33 St & Broadway","v":18,"i":29,"f":49},{"n":"W 34 St & E 34 St","v":20,"i":27,"f":36},{"n":"E 35 St & Madison Ave","v":20,"i":24,"f":28},{"n":"W 27 St & W 26 St","v":24,"i":24,"f":12},{"n":"7 Ave & W 28 St","v":22,"i":26,"f":26},{"n":"Ave Of The Americas & W 29 St","v":25,"i":32,"f":31},{"n":"Ave Of The Americas & W 30 St","v":30,"i":39,"f":35},{"n":"E 32 St & 5 Ave","v":22,"i":30,"f":36},{"n":"Madison Ave & E 33 St","v":22,"i":30,"f":37},{"n":"W 26 St & 7 Ave","v":23,"i":28,"f":26},{"n":"W 28 St & Ave Of The Americas","v":37,"i":46,"f":29},{"n":"Broadway & W 29 St","v":39,"i":47,"f":28},{"n":"Madison Ave & E 30 St","v":34,"i":42,"f":30},{"n":"Park Ave & E 32 St","v":52,"i":62,"f":28},{"n":"Lexington Ave & E 33 St","v":42,"i":44,"f":16},{"n":"Ave Of The Americas & W 25 St","v":21,"i":28,"f":35},{"n":"Broadway & W 26 St","v":25,"i":41,"f":51},{"n":"Madison Ave & E 28 St","v":33,"i":47,"f":40},{"n":"Park Ave S & E 29 St","v":77,"i":84,"f":21},{"n":"Lexington Ave & E 30 St","v":100,"i":100,"f":12},{"n":"W 24 St & Broadway","v":8,"i":27,"f":77},{"n":"Madison Ave & E 25 St","v":7,"i":33,"f":87},{"n":"Park Ave S & E 26 St","v":38,"i":53,"f":42},{"n":"Lexington Ave & E 28 St","v":93,"i":93,"f":13},{"n":"Ave Of The Americas & W 23 St","v":12,"i":19,"f":44},{"n":"5 Ave & E 21 St","v":13,"i":32,"f":67},{"n":"E 22 St & Broadway","v":9,"i":42,"f":89},{"n":"Park Ave S & E 24 St","v":13,"i":33,"f":68},{"n":"Lexington Ave & E 25 St","v":32,"i":40,"f":31},{"n":"Ave Of The Americas & W 20 St","v":13,"i":21,"f":46},{"n":"E 18 St & 5 Ave","v":19,"i":29,"f":45},{"n":"E 20 St & Broadway","v":26,"i":44,"f":49},{"n":"Park Ave S & E 21 St","v":26,"i":41,"f":46},{"n":"Lexington Ave & E 22 St","v":15,"i":21,"f":36},{"n":"Ave Of The Americas & W 17 St","v":12,"i":15,"f":34},{"n":"5 Ave & E 16 St","v":12,"i":15,"f":29},{"n":"5 Ave & E 17 St","v":21,"i":28,"f":35},{"n":"E 18 St & Park Ave S","v":33,"i":39,"f":28},{"n":"Ave Of The Americas & W 14 St","v":6,"i":6,"f":18},{"n":"E 14 St & 5 Ave","v":10,"i":12,"f":27},{"n":"E 16 St & Union Sq E","v":19,"i":26,"f":35},{"n":"E 17 St & Irving Pl","v":31,"i":33,"f":20},{"n":"E 14 St & Irving Pl","v":17,"i":19,"f":22}];
  const DIST = {
    h: { D: DH, svg: "maps/index.svg", name: "Central Harlem", cd: "CD 10",
      live: "Central Harlem has no POPS, so supply averages the other five designed layers.",
      liveI: "Bodegas are still pending, so need averages the other five adapted layers.",
      ex: ["Lenox Ave & W 130 St", "Lenox Ave & W 135 St"],
      where: ["The core, W 117–138 St, along Lenox Ave, Adam Clayton Powell Jr Blvd and Frederick Douglass Blvd",
        "The edges of the core, W 111–120 St to the south and W 139–143 St to the north",
        "North of W 144 St toward the Harlem River, and the park edge at Central Park North"] },
    m: { D: DM, svg: "maps/index_midtown.svg", name: "Midtown", cd: "CD 5",
      live: "All six designed layers are present in Midtown, including 106 POPS.",
      liveI: "Midtown has no community gardens and bodegas are still pending, so need averages the other four adapted layers.",
      ex: ["Lexington Ave & E 30 St", "5 Ave & W 42 St"],
      where: ["Lexington Ave and Park Ave S, E 28–30 St",
        "The Garment District (7–8 Ave, W 34–41 St), Murray Hill, and Fifth and Sixth Ave around W 46–52 St",
        "Most of the district: the plaza- and POPS-rich blocks from Bryant Park to Central Park S, Flatiron and Madison Square"] }
  };
  const CARDS = [{"p":"13","t":"Long sidewalk with bins and a lone seat by the shops","c":"Street & edge context","col":"#a3a3a3","pl":"FDB & W 133 St","s":"87","k":"sit","o":"Seat","q":"1","a":"Intended","img":"img/cards/g_c0.jpg"},{"p":"14","t":"A plastic chair set out by a 99¢ store door","c":"Improvised seating & gathering","col":"#c2410c","pl":"FDB & W 133 St","s":"87","k":"sit","o":"Chair","q":"1","a":"Improvised","img":"img/cards/g_c1.jpg"},{"p":"18","t":"Row-house stoops behind iron gates","c":"Stoops & thresholds","col":"#7a5236","pl":"W 135 St & FDB","s":"87","k":"sit","o":"Stoop","q":"1","a":"Improvised","img":"img/cards/g_c2.jpg"},{"p":"19","t":"Café barriers and seats on the sidewalk: seating for customers","c":"Paid seating (cafés, dining)","col":"#7c3aed","pl":"W 135 St & ACP Blvd","s":"84","k":"sit","o":"Café seat","q":"2","a":"Intended","img":"img/cards/g_c3.jpg"},{"p":"8","t":"Corner shed wrapping a tower base","c":"Sheds & construction edges","col":"#6b7280","pl":"FDB & W 129 St","s":"39","k":"shelter","o":"Shed","q":"3","a":"Improvised","img":"img/cards/g_c4.jpg"},{"p":"25","t":"“No trespassing — residents and their guests only”","c":"Signs & rules","col":"#111111","pl":"W 147 St & ACP Blvd","s":"13","k":"none","o":"Gate + sign","q":"4","a":"Intended","img":"img/cards/g_c5.jpg"},{"p":"6","t":"Vendor table piled with goods, open to passers-by","c":"Sidewalk commerce","col":"#d97706","pl":"FDB & W 125 St","s":"63","k":"none","o":"Vendor","q":"2","a":"Improvised","img":"img/cards/g_c6.jpg"}];
  const QUAL = [
    ["Designed vs. used", [["q1", "Plaza tables, mostly empty"], ["q2", "Workers on a ledge"], ["q3", "POPS, no one inside"]]],
    ["Invitation, ownership, control", [["q4", "“Residents only”"], ["q5", "BID banners"], ["q6", "“Lawn closed”"]]],
    ["Formal vs. informal", [["q7", "Sponsored bench"], ["q8", "Chair by a shop door"], ["q9", "Vendor table"]]]
  ];
  const LAYERS = [["1f5fbf","Benches",37],["4dabf7","Bus shelters",81],["2e8b3d","Parks & playgrounds",18],["0c8599","Plazas & malls",7],["7048e8","POPS",0],["5f3dc4","Public libraries",5],
    ["a0522d","Stoops*",1972],["f59f00","Food vendors*",32],["d6336c","Barbershops & salons",20],["868e96","Laundromats",6],["66a80f","Community gardens",28],["e8590c","Bodegas (pending)",null]];
  const SECS = ["1. Question", "2. Index", "3. Field observation", "4. Care"];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const short = n => n.replace("Adam Clayton Powell Jr Blvd", "ACP Blvd").replace("Frederick Douglass Blvd", "FDB");

  const qualEl = document.getElementById("qual"); if (qualEl) qualEl.innerHTML = QUAL.map(([k, items]) =>
    `<div class="grp" style="flex:1"><div class="k">${esc(k)}</div><div class="row">${items.map(([f, c]) =>
      `<div class="grp" style="flex:1"><button class="ph" style="height:360px" data-full="img/${f}.jpg"><img src="img/${f}.jpg" alt="${esc(c)}"></button><div class="cap">${esc(c)}</div></div>`).join("")}</div></div>`).join("");
  document.querySelectorAll(".rail").forEach(r => { r.innerHTML = "<i></i>".repeat(+r.dataset.n); [...r.children].forEach((seg, i) => seg.style.transitionDelay = (i * .04) + "s"); });

  // fieldwork matrix cards
  document.querySelectorAll(".qc[data-q]").forEach(box => {
    box.innerHTML = CARDS.filter(p => p.q === box.dataset.q).map(p => `<div class="fc"><button class="ph" data-full="${p.img}"><img src="${p.img}" alt="${esc(p.t)}"></button>
      <div class="o">${esc(p.o)}</div><div class="ca ${p.a.toLowerCase()}">${esc(p.a)} · ${esc(p.s)}</div><div class="w">${esc(p.pl)}</div></div>`).join("");
  });

  // data table toggle
  const pk = document.getElementById("pickuse"); if (pk) pk.onclick = function () { const c = this.closest(".card"); c.classList.toggle("picked"); this.classList.toggle("on"); this.textContent = c.classList.contains("picked") ? "Show all" : "Highlight what I use"; };

  // ---------- hex motif ----------
  const COLORS = ["#d0453a","#5F7FA6","#e39a9a","#8a6bbf","#c9569b","#7E9DC2","#A9C2DD","#e88f3a","#f2d06b","#b8b34f","#f0c49a","#8e1f2e","#d78fc4","#9cc79b","#EDE2E5"];
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const hp = (cx, cy, r) => [...Array(6)].map((_, i) => { const a = Math.PI / 180 * (60 * i - 30); return (cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1); }).join(" ");
  document.querySelectorAll("svg[data-hex]").forEach((svg, n) => {
    const rand = rng(101 + n * 37), cols = 11, rows = 12, r = 38, w = Math.sqrt(3) * r, h = 1.5 * r, out = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const d = Math.hypot((i - (cols - 1) / 2) / cols, (j - (rows - 1) / 2) / rows) + (rand() - .5) * .24;
      if (d > .48) continue;
      const x = r + i * w + (j % 2 ? w / 2 : 0), y = r + j * h, q = rand();
      out.push(q < .2 ? `<polygon points="${hp(x, y, r)}" fill="none" stroke="#1F3550" stroke-width="1.4"/>`
        : q < .28 ? `<polygon points="${hp(x, y, r * .82)}" fill="none" stroke="#1a1a1a" stroke-width="2"/>`
        : `<polygon points="${hp(x, y, r)}" fill="${COLORS[Math.floor(rand() * COLORS.length)]}" opacity="${[1, .92, .8][Math.floor(rand() * 3)]}" stroke="#F7EEF0" stroke-width="3"/>`);
    }
    svg.setAttribute("viewBox", `0 0 ${cols * w + w / 2 + r} ${rows * h + r}`);
    svg.innerHTML = out.join("");
  });

  // step diagrams (how it is built)
  {
    const H = (x, y, r, a) => `<polygon points="${hp(x, y, r)}" ${a}/>`;
    const S = [
      `<circle cx="40" cy="70" r="6" fill="#A85C5C"/><circle cx="80" cy="40" r="6" fill="#C9817A"/><circle cx="120" cy="80" r="6" fill="#5F7FA6"/><circle cx="160" cy="50" r="6" fill="#4B6C93"/>`,
      `<circle cx="100" cy="60" r="52" fill="#C46682" opacity=".18"/><circle cx="100" cy="60" r="34" fill="#C46682" opacity=".25"/><circle cx="100" cy="60" r="16" fill="#C46682" opacity=".4"/><circle cx="100" cy="60" r="6" fill="#A85C5C"/><text x="100" y="118" font-size="13" text-anchor="middle" fill="#5E6B7E">≈ 450 m</text>`,
      `<rect x="30" y="80" width="30" height="30" fill="#1F3550"/><rect x="85" y="50" width="30" height="60" fill="#1F3550"/><rect x="140" y="10" width="30" height="100" fill="#C46682"/><line x1="20" y1="10" x2="185" y2="10" stroke="#5E6B7E" stroke-dasharray="3 4"/><text x="186" y="14" font-size="12" fill="#5E6B7E">1</text>`,
      `<circle cx="45" cy="40" r="22" fill="#C46682" opacity=".75"/><circle cx="45" cy="90" r="22" fill="#4B6C93" opacity=".75"/><text x="80" y="45" font-size="16" font-weight="700" fill="#1F3550">need</text><text x="80" y="95" font-size="16" font-weight="700" fill="#1F3550">supply</text>`,
      H(60, 60, 26, 'fill="#EFDADF"') + H(105, 34, 26, 'fill="#C46682"') + H(105, 86, 26, 'fill="#C46682"') + H(150, 60, 26, 'fill="#DDA3B4"') + `<text x="105" y="40" font-size="14" font-weight="700" text-anchor="middle" fill="#F7EEF0">100</text>`
    ];
    document.querySelectorAll("svg[data-step]").forEach(s => s.innerHTML = S[+s.dataset.step]);
  }

  // ---------- v3 hex maps: index, need, supply, high need, places ----------
  const RAMP = { v: ["#F7EEF0","#EFDADF","#DDA3B4","#C46682","#C46682","#99105b","#5a0b35"],
    i: ["#F7EEF0","#fcd5c4","#fc9272","#fb6a4a","#ef3b2c","#A85C5C","#67000d"],
    f: ["#F7EEF0","#d6eccd","#a1d99b","#74c476","#41ab5d","#238b45","#00441b"] };
  const NAMES = { v: "Linger index", i: "Need · adapted", f: "Supply · designed", h: "High need 60+", p: "Places" };
  const col = (r, x) => { x = Math.max(0, Math.min(100, x)); const t = x / 100 * (r.length - 1), k = Math.min(r.length - 2, Math.floor(t)), u = t - k;
    const a = h => [1, 3, 5].map(j => parseInt(h.substr(j, 2), 16)), A = a(r[k]), B = a(r[k + 1]); return "rgb(" + A.map((c, j) => Math.round(c + (B[j] - c) * u)).join(",") + ")"; };
  const maps = {};
  const INF = ["a0522d","e8590c","d6336c","f59f00","868e96","66a80f"], FOR = ["1f5fbf","2e8b3d","7048e8","0c8599","5f3dc4","4dabf7"];
  function hexMap(box, svgText, D) {
    box.innerHTML = svgText + '<div class="mtip"></div>';
    const svg = box.querySelector("svg"), hx = [...svg.querySelectorAll(".hx")], lb = [...svg.querySelectorAll(".lb")], tip = box.querySelector(".mtip"), pts = svg.querySelector(".pts");
    // halos: one soft circle per place (about a 5-minute walk)
    const NS = "http://www.w3.org/2000/svg", halo = document.createElementNS(NS, "g"); halo.setAttribute("class", "halo");
    pts.querySelectorAll("g[data-l]").forEach(g => {
      const cs = [...g.querySelectorAll("circle")], h = document.createElementNS(NS, "g"), l = g.dataset.l;
      h.dataset.l = l; h.dataset.n = cs.length; h.setAttribute("fill", "#" + l);
      h.innerHTML = cs.map(c => `<circle cx="${c.getAttribute("cx")}" cy="${c.getAttribute("cy")}" r="34"/>`).join("");
      halo.appendChild(h);
    });
    pts.parentNode.insertBefore(halo, pts);
    let view = box.dataset.view, tipOn = true;
    const hexFill = (key, hiOnly) => hx.forEach((p, j) => { const dd = D[j]; p.style.fillOpacity = 1; p.style.stroke = "";
      p.style.fill = hiOnly && dd.v < 60 ? "#EDE2E5" : col(RAMP[key], dd[key]); });
    const labels = (key, hiOnly) => lb.forEach((t, j) => { const dd = D[j], x = dd[key]; t.textContent = key && (!hiOnly || dd.v >= 60) ? x : ""; t.style.fill = x > 55 ? "#F7EEF0" : "#1F3550"; });
    const showPts = which => pts.querySelectorAll("g[data-l]").forEach(g => g.style.opacity = which === "all" || (which === "inf" && INF.includes(g.dataset.l)) || (which === "for" && FOR.includes(g.dataset.l)) ? 1 : 0);
    const showHalo = mode => halo.querySelectorAll("g").forEach(g => {
      if (!mode) { g.style.opacity = 0; return; }
      const n = +g.dataset.n, inf = INF.includes(g.dataset.l);
      g.setAttribute("fill", mode === "group" ? (inf ? "#A85C5C" : "#5F7FA6") : "#" + g.dataset.l);
      g.style.opacity = 1; g.setAttribute("fill-opacity", mode === "group" ? Math.min(.22, .5 / Math.sqrt(n)).toFixed(3) : (n > 500 ? .012 : .07)); });
    const draw = v => { view = v || view; const key = view === "i" || view === "f" ? view : "v";
      pts.style.display = view === "p" ? "" : "none"; showHalo(0); showPts("all");
      if (view === "p") hx.forEach(p => { p.style.fill = col(RAMP.v, D[hx.indexOf(p)].v * .35); });
      else hexFill(key, view === "h");
      labels(view === "p" ? null : key, view === "h"); };
    const step = k => {
      tipOn = k >= 3 && k < 7; pts.style.display = "";
      if (k <= 2 || k === 7 || k === 8) { hx.forEach(p => { p.style.fill = "#F7EEF0"; p.style.fillOpacity = k === 2 ? .0 : 0; p.style.stroke = k === 2 ? "#cfc6b9" : "transparent"; }); labels(null); }
      if (k === 0) { showPts("all"); showHalo(0); }
      if (k === 1) { showPts("all"); showHalo("all"); }
      if (k === 2) { showPts("all"); showHalo("group"); }
      if (k === 7) { showPts("for"); showHalo(0); }
      if (k === 8) { showPts("inf"); showHalo(0); }
      if (k === 3) { hexFill("i"); labels("i"); showPts("inf"); showHalo(0); }
      if (k === 4) { hexFill("f"); labels("f"); showPts("for"); showHalo(0); }
      if (k === 5) { hexFill("v"); labels("v"); showPts("none"); showHalo(0); }
      if (k === 6) { hexFill("v", true); labels("v", true); showPts("none"); showHalo(0); }
    };
    hx.forEach((p, j) => {
      p.addEventListener("mousemove", e => { if (!tipOn) return; const dd = D[j], r = box.getBoundingClientRect(), f = box.offsetWidth / r.width;
        tip.innerHTML = `<div style="font-weight:700">${esc(short(dd.n))}</div>Linger index <b>${dd.v}</b><div class="f">need ${dd.i} × (1 − supply ${dd.f})</div>`;
        tip.style.left = Math.min((e.clientX - r.left) * f + 16, box.offsetWidth - 150) + "px"; tip.style.top = ((e.clientY - r.top) * f + 16) + "px"; tip.style.opacity = 1; });
      p.addEventListener("mouseleave", () => tip.style.opacity = 0);
    });
    const select = j => { hx.forEach(p => p.classList.remove("sel")); if (j == null) return; const p = hx[j]; p.classList.add("sel"); p.parentNode.appendChild(p); };
    if (view) draw();
    return { draw, step, select, D };
  }

  // ---------- the index as a click-through: nodes → halos → scale → need → supply → index → 60+ ----------
  const fx = (d, n) => { const r = d.D.find(x => x.n === n); return r ? `<div class="e" data-n="${esc(n)}"><div class="pl">${esc(short(n))}</div><div class="eq">need ${r.i} × (1 − supply ${r.f}) → <em>${r.v}</em></div></div>` : ""; };
  const ISORDER = [0, 7, 8, 1, 2, 5], ISTXT = [0, 4, 3, 1, 2, 5];
  const istepsFor = k => { const d = DIST[k], hi = d.D.filter(x => x.v >= 60).length; const base = [
    ["Places", "Every place", `Six designed and six adapted layers, every place in the data for ${d.name}. Each layer is one kind of place: stoops, vendors, benches, shelters, parks, libraries…`],
    ["Radius", "5-minute walk", "Each point spreads a soft halo, a 160 m Gaussian that is mostly gone by about 450 m: roughly how far someone would walk to stop there. Parks count more the bigger they are."],
    ["Scale", "0 to 1", "Each layer is divided by its highest value in the district, so 1,972 stoops don’t drown out 5 libraries. Adapted layers are then averaged into <b style=\"color:#A85C5C\">need</b> and designed layers into <b style=\"color:var(--green)\">supply</b>, each rescaled 0–1."],
    ["Adapted", "Need", `These layers count as need: stoops, barbershops, food vendors, laundromats, community gardens and bodegas. People stay here without being invited. <span class="mute">${d.liveI}</span>`],
    ["Designed", "Supply", `These layers count as supply: benches, bus shelters, parks & playgrounds, plazas & malls, POPS and libraries. What the city designs for pausing. <span class="mute">${d.live}</span>`],
    ["Index", "0 to 100", `Need × (1 − supply), worked out street by street, then averaged into 240 m hexagons and scaled so the highest = 100. Because it multiplies before averaging, a hexagon’s two numbers won’t multiply out exactly.`],
  ]; return ISTXT.map(o => base[o]); };
  const ISTEPS = istepsFor("h");
  const stepl = document.getElementById("stepl"), spanel = document.getElementById("spanel"), idxBar = document.getElementById("idxbar"), idxLbl = document.getElementById("idxlbl");
  stepl.innerHTML = ISTEPS.slice(0, 6).map((x, k) => `<button data-k="${k}"><i>${k + 1}</i><b>${x[0]}</b><span>${x[1]}</span></button>`).join("");
  let istep = 0;
  const dist = { idxmap: "h", resmap: "h" }, svgs = {};
  function indexStep(k) {
    istep = k;
    [...stepl.children].forEach((b, j) => { b.classList.toggle("on", j === k); b.classList.toggle("done", j < k); });
    spanel.innerHTML = istepsFor(dist.idxmap)[k][2];
    const o = ISORDER[k], key = o === 3 ? "i" : o === 4 ? "f" : o === 5 ? "v" : null;
    idxBar.style.background = key ? `linear-gradient(90deg,${RAMP[key].join(",")})` : "transparent";
    idxLbl.textContent = key ? NAMES[key] : "";
    idxBar.parentNode.style.opacity = key ? 1 : 0;
    if (maps.idxmap) maps.idxmap.step(o);
  }
  spanel.addEventListener("click", e => { const el = e.target.closest(".e"); if (!el || !maps.idxmap) return; maps.idxmap.select(maps.idxmap.D.findIndex(dd => dd.n === el.dataset.n)); });
  const getSvg = k => svgs[k] = svgs[k] || (window.MAPSVG && window.MAPSVG[DIST[k].svg] ? Promise.resolve(window.MAPSVG[DIST[k].svg]) : fetch(DIST[k].svg).then(r => r.text()));
  function setDist(id, k) {
    dist[id] = k; const box = document.getElementById(id), card = box.closest(".card");
    card.querySelectorAll(".dtog button").forEach(b => b.classList.toggle("on", b.dataset.d === k));
    card.querySelectorAll(".dn").forEach(el => el.textContent = DIST[k].name);
    return getSvg(k).then(t => { maps[id] = hexMap(box, t, DIST[k].D); if (id === "idxmap") indexStep(istep); });
  }
  document.querySelectorAll(".dtog").forEach(tg => tg.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b || !b.closest(".card.cur")) return;
    setDist(tg.dataset.for, b.dataset.d);
  }));
  setDist("idxmap", "h");
  const cmpStats = (k, el) => { const D = DIST[k].D, hi = D.filter(d => d.v >= 60).length, top = [...D].sort((a, b) => b.v - a.v).slice(0, 3);
    el.innerHTML = `<div class="big">${hi}</div><div class="lbl">of ${D.length} score 60+</div><div class="k" style="margin-top:20px">Highest scores</div><div class="top">${top.map(d => `<div><span>${esc(short(d.n))}</span><b>${d.v}</b></div>`).join("")}</div>`; };
  [["h", "cmpH", "cmpStatsH"], ["m", "cmpM", "cmpStatsM"]].forEach(([k, m, st]) => getSvg(k).then(t => { maps[m] = hexMap(document.getElementById(m), t, DIST[k].D); cmpStats(k, document.getElementById(st)); }));

  // results card: bands + list computed from the same data
  const list = document.getElementById("list60") || document.createElement("div");
  function results(k) {
    const D = DIST[k].D, n = D.length, hi = D.filter(d => d.v >= 60).length, mid = D.filter(d => d.v >= 30 && d.v < 60).length, lo = n - hi - mid;
    document.getElementById("r-hi").textContent = hi; document.getElementById("r-pc").textContent = Math.round(hi / n * 100) + "%"; document.getElementById("r-n").textContent = n;
    document.getElementById("r-sub").textContent = `${DIST[k].name} · ${hi} of ${n} hexagons`;
    const where = DIST[k].where;
    document.getElementById("bands").innerHTML = [["60+", hi, "var(--m)"], ["30–59", mid, "var(--ink)"], ["Under 30", lo, "var(--ink)"]].map((b, j) =>
      `<div class="band"><b style="color:${b[2]}">${b[0]}</b><span class="bn">${b[1]} hexagons</span><span>${where[j]}</span></div>`).join("");
    const top = D.map((d, j) => [d, j]).filter(([d]) => d.v >= 60).sort((a, b) => b[0].v - a[0].v);
    list.innerHTML = top.map(([d, j]) => `<button data-j="${j}"><span>${esc(short(d.n))}</span><b>${d.v}</b></button>`).join("");
  }
  list.addEventListener("click", e => { const b = e.target.closest("button"); if (!b || !b.closest(".card.cur") || !maps.resmap) return;
    const on = !b.classList.contains("on"); list.querySelectorAll("button").forEach(x => x.classList.remove("on"));
    if (on) { b.classList.add("on"); maps.resmap.select(+b.dataset.j); } else maps.resmap.select(null); });
  // ---------- zoomable map viewer (works inside the scaled canvas) ----------
  function zoomer(box, src, ar, pins = []) {
    box.innerHTML = `<div class="cv"><img src="${src}" alt=""></div><div class="zc"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">−</button><button aria-label="Reset" style="font-size:.7em">⟲</button></div><div class="tip"></div>`;
    const cv = box.querySelector(".cv"), tip = box.querySelector(".tip");
    let k = 1, x = 0, y = 0, bw, bh, cw, ch;
    const fit = () => { bw = box.offsetWidth; bh = box.offsetHeight; if (bw / bh > ar) { ch = bh; cw = bh * ar; } else { cw = bw; ch = bw / ar; } cv.style.width = cw + "px"; cv.style.height = ch + "px"; };
    const apply = () => { k = Math.max(1, Math.min(8, k));
      if (k === 1) { x = (bw - cw) / 2; y = (bh - ch) / 2; }
      else { x = Math.max(Math.min((bw - cw * k) / 2, bw - cw * k), Math.min(Math.max((bw - cw * k) / 2, 0), x)); y = Math.max(Math.min((bh - ch * k) / 2, bh - ch * k), Math.min(Math.max((bh - ch * k) / 2, 0), y)); }
      cv.style.transform = `translate(${x}px,${y}px) scale(${k})`;
      cv.querySelectorAll(".pin").forEach(p => p.style.transform = `translate(-50%,-50%) scale(${1 / k})`); };
    const zoomAt = (f, px, py) => { const nk = Math.max(1, Math.min(8, k * f)); x = px - (px - x) * nk / k; y = py - (py - y) * nk / k; k = nk; apply(); };
    const local = e => { const r = box.getBoundingClientRect(), f = box.offsetWidth / r.width; return [(e.clientX - r.left) * f, (e.clientY - r.top) * f, f]; };
    const active = () => !box.closest(".card") || box.closest(".card").classList.contains("cur");
    cv.insertAdjacentHTML("beforeend", pins.map(p => `<button class="pin" data-id="${esc(p.id)}" style="left:${p.x * 100}%;top:${p.y * 100}%" aria-label="${esc(p.t)}"></button>`).join(""));
    box.addEventListener("wheel", e => { if (!active() || !(e.ctrlKey || e.metaKey || box.closest(".lb"))) return; e.preventDefault(); e.stopPropagation(); const [px, py] = local(e); zoomAt(e.deltaY < 0 ? 1.2 : 1 / 1.2, px, py); }, { passive: false });
    let drag = null;
    box.addEventListener("pointerdown", e => { if (!active() || e.target.closest("button")) return; const [, , f] = local(e); drag = { sx: e.clientX, sy: e.clientY, x0: x, y0: y, f }; box.classList.add("drag"); box.setPointerCapture(e.pointerId); });
    box.addEventListener("pointermove", e => { if (!drag) return; x = drag.x0 + (e.clientX - drag.sx) * drag.f; y = drag.y0 + (e.clientY - drag.sy) * drag.f; apply(); });
    box.addEventListener("pointerup", () => { drag = null; box.classList.remove("drag"); });
    const [bi, bo, br] = box.querySelectorAll(".zc button");
    bi.onclick = () => zoomAt(1.4, bw / 2, bh / 2); bo.onclick = () => zoomAt(1 / 1.4, bw / 2, bh / 2); br.onclick = () => { k = 1; apply(); };
    const show = (p, on) => { const el = cv.querySelector(`.pin[data-id="${p.id}"]`); el.classList.toggle("hl", on);
      if (!on) { tip.classList.remove("on"); return; }
      tip.textContent = p.t; tip.classList.add("on");
      tip.style.left = Math.min(bw - tip.offsetWidth - 8, Math.max(8, x + p.x * cw * k + 20)) + "px"; tip.style.top = Math.max(8, y + p.y * ch * k - 50) + "px"; };
    const focus = id => { const p = pins.find(q => q.id === id); if (!p) return; k = 3; x = bw / 2 - p.x * cw * k; y = bh / 2 - p.y * ch * k; apply(); pins.forEach(q => show(q, false)); setTimeout(() => show(p, true), 50); };
    cv.addEventListener("click", e => { const b = e.target.closest(".pin"); if (b && active()) { box.dispatchEvent(new CustomEvent("pin", { detail: b.dataset.id })); focus(b.dataset.id); } });
    new ResizeObserver(() => { fit(); apply(); }).observe(box);
    fit(); apply();
    return { focus };
  }
  const viewers = new Map();
  document.querySelectorAll(".card .zm[data-img]").forEach(b => viewers.set(b, zoomer(b, b.dataset.img, +b.dataset.ar, JSON.parse(b.dataset.pins || "[]"))));

  document.querySelectorAll(".slot[data-src]").forEach(s => { if (s.dataset.src) s.innerHTML = `<iframe src="${esc(s.dataset.src)}" title="Atlas view" loading="lazy"></iframe>`; else if (s.dataset.art) s.innerHTML = `<img src="${esc(s.dataset.art)}" alt="" style="width:100%;height:100%;object-fit:contain">`; });

  // ---------- live atlas embed ----------
  const aw = document.getElementById("atlasbox"), aframe = aw.querySelector("iframe");
  const atlasOff = () => { aw.classList.remove("live"); };
  aw.querySelector(".shield").addEventListener("click", e => { if (!aw.closest(".card").classList.contains("cur")) return; e.stopPropagation(); aw.classList.add("live"); });
  aw.querySelector(".aback").addEventListener("click", e => { e.stopPropagation(); atlasOff(); });
  aframe.addEventListener("load", () => { try { aframe.contentWindow.addEventListener("keydown", e => { if (e.key === "Escape") { atlasOff(); window.focus(); } }); } catch (_) {} });

  // ---------- canvas camera ----------
  const view = document.getElementById("view"), world = document.getElementById("world");
  const cards = [...document.querySelectorAll(".card")];
  const cardRect = c => { const s = +c.dataset.scale; return { x: c.offsetLeft, y: c.offsetTop, w: 1920 * s, h: 1080 * s }; };
  const union = rs => { const x0 = Math.min(...rs.map(r => r.x)), y0 = Math.min(...rs.map(r => r.y)), x1 = Math.max(...rs.map(r => r.x + r.w)), y1 = Math.max(...rs.map(r => r.y + r.h)); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; };
  const pad = (r, p) => ({ x: r.x - p, y: r.y - p, w: r.w + 2 * p, h: r.h + 2 * p });

  world.style.transition = "none"; world.style.transform = "none";
  const wr = world.getBoundingClientRect(), phr = {}, last = {};
  document.querySelectorAll(".bp").forEach(sp => {
    const rs = [...sp.getClientRects()].map(r => ({ x: r.left - wr.left, y: r.top - wr.top, w: r.width, h: r.height }));
    phr[sp.dataset.p] = union(rs); last[sp.dataset.p] = rs;
  });
  const briefEl = document.getElementById("brief"), briefR = { x: briefEl.offsetLeft, y: briefEl.offsetTop, w: briefEl.offsetWidth, h: briefEl.offsetHeight };
  const titleEl = document.getElementById("title"), titleR = { x: titleEl.offsetLeft, y: titleEl.offsetTop, w: titleEl.offsetWidth, h: titleEl.offsetHeight };

  // projection cones from each part of the brief down to its cluster
  const secCards = s => cards.filter(c => +c.dataset.sec === s);
  const links = document.getElementById("links"); let lk = "";
  [1, 2, 3, 4].forEach(s => {
    const cl = union(secCards(s).map(cardRect));
    const ax = cl.x + cl.w / 2, ay = briefR.y + briefR.h + 70, l = [cl.x, cl.y - 60], r = [cl.x + cl.w, cl.y - 60];
    lk += `<g class="cone" data-s="${s}">`;
    lk += `<text x="${cl.x}" y="${cl.y - 100}" font-family="Hanken Grotesk, Helvetica, sans-serif" font-weight="900" font-size="64" fill="#C46682">${SECS[s - 1].toUpperCase()}</text></g>`;
  });
  links.innerHTML = lk;

  const all = pad(union([titleR, briefR, ...cards.map(cardRect)]), 160);
  const partR = p => { const sp = briefEl.querySelector(`.bp[data-p="${p}"]`); if (!sp) return briefR; const wr = world.getBoundingClientRect(), k = wr.width / world.offsetWidth || 1; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const q of sp.getClientRects()) { x0 = Math.min(x0, (q.left - wr.left) / k); y0 = Math.min(y0, (q.top - wr.top) / k); x1 = Math.max(x1, (q.right - wr.left) / k); y1 = Math.max(y1, (q.bottom - wr.top) / k); } return x1 > x0 ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : briefR; };
  const heroC = document.getElementById("c-hero");
  const titleStop = { x: titleEl.offsetLeft - 120, y: titleEl.offsetTop - 80, w: titleEl.offsetWidth + 240, h: titleEl.offsetHeight + 160 };
  const cmapEl = titleEl.querySelector(".cmap"), mapR = cmapEl ? { x: titleEl.offsetLeft + cmapEl.offsetLeft - 40, y: titleEl.offsetTop + cmapEl.offsetTop - 120, w: cmapEl.offsetWidth + 80, h: cmapEl.offsetHeight + 160 } : pad(cardRect(heroC), 30);
  const STOPS = [{ n: "Atlas of Lingering", r: titleStop }, { n: "The map", r: pad(cardRect(heroC), 30 * +heroC.dataset.scale), card: heroC }, { n: "Overview", r: all, ov: 1 }];
  secCards(0).filter(c => c !== heroC).forEach(c => STOPS.push({ n: c.querySelector("h2").textContent, r: pad(cardRect(c), 30 * +c.dataset.scale), card: c }));
  [1, 2, 3, 4].forEach(s => {
    STOPS.push({ n: `Brief · ${SECS[s - 1]}`, r: pad(partR(s), 140), p: s, sec: s });
    if (s === 2) STOPS.push({ n: "Transition · the city", r: mapR, mapStop: 1, tr: 1 });
    secCards(s).forEach(c => { const n = +c.dataset.steps || 0, base = { n: c.querySelector("h2").textContent, r: pad(cardRect(c), 30 * +c.dataset.scale), card: c, sec: s, opt: !!c.dataset.opt };
      const rv = +c.dataset.reveal || 0; if (rv) { for (let k = 0; k < rv; k++) STOPS.push({ ...base, n: `${base.n} · ${k + 1}/${rv}`, rv: k }); } else if (!n) STOPS.push(base); else for (let k = 0; k < n; k++) STOPS.push({ ...base, n: `${base.n} · ${k + 1}/${n} ${ISTEPS[k][0]}`, step: k }); });
  });
  STOPS.push({ n: "Overview", r: all, ov: 1 });

  let cams = [], t = 0, tTarget = 0, cur = -1, raf = 0;
  const fitR = r => { const W = view.clientWidth, H = view.clientHeight, k = Math.min(W / r.w, H / r.h); return { k, cx: r.x + r.w / 2, cy: r.y + r.h / 2 }; };
  const refit = () => { cams = STOPS.map(s => fitR(s.r)); };
  if (document.fonts) document.fonts.ready.then(() => { STOPS.forEach(s => { if (s.p && !s.card) s.r = pad(partR(s.p), 140); }); refit(); });
  const ease = f => f * f * (3 - 2 * f);
  function render() {
    const W = view.clientWidth, H = view.clientHeight, i = Math.min(Math.floor(t), STOPS.length - 2), f = ease(Math.min(1, Math.max(0, t - i)));
    const a = cams[i], b = cams[i + 1];
    let k = Math.exp(Math.log(a.k) * (1 - f) + Math.log(b.k) * f);
    // long jumps fly: zoom out on the way, then back in
    const far = Math.hypot(b.cx - a.cx, b.cy - a.cy), kFly = Math.min(W, H) / (far * 1.25);
    if (kFly < k) { const w = Math.sin(Math.PI * f); k = Math.exp(Math.log(k) * (1 - w) + Math.log(kFly) * w); }
    const cx = a.cx + (b.cx - a.cx) * f, cy = a.cy + (b.cy - a.cy) * f;
    world.style.transform = `translate(${W / 2 - cx * k}px,${H / 2 - cy * k}px) scale(${k})`;
    const n = Math.round(t); if (n !== cur) setState(n);
  }
  function tick() { const d = tTarget - t; t = Math.abs(d) < .001 ? tTarget : t + d * .12; render(); raf = t !== tTarget ? requestAnimationFrame(tick) : 0; }
  const moveTo = v => { tTarget = Math.max(0, Math.min(STOPS.length - 1, v)); if (!raf) raf = requestAnimationFrame(tick); };
  const go = i => moveTo(i);
  const step = d => { let i = d > 0 ? Math.floor(tTarget) + 1 : Math.ceil(tTarget) - 1; while (STOPS[i] && STOPS[i].opt) i += d; go(i); };

  const prog = document.getElementById("prog"), toprail = document.getElementById("toprail"), whereEl = document.getElementById("where");
  prog.innerHTML = SECS.map((s, i) => `<button data-go="${i + 1}"><span class="pn">${s.slice(0, s.indexOf(" "))}</span> ${s.slice(s.indexOf(" ") + 1)}</button>`).join("");
  const hexrail = document.getElementById("hexrail");
  if (hexrail) { hexrail.innerHTML = STOPS.map((s, j) => `<i data-j="${j}" title="${j + 1} · ${esc(s.n)}"></i>`).join(""); hexrail.addEventListener("click", e => { const h = e.target.closest("i[data-j]"); if (h) go(+h.dataset.j); }); }
  let prevCard = null;
  // brief stops: the brief enlarged to fill the page, current part highlighted
  const bs = document.getElementById("bslide"), bst = document.getElementById("bst"), bsk = document.getElementById("bsk");
  bst.innerHTML = document.getElementById("brief").innerHTML;
  const fitBs = () => { const t = document.querySelector(".chrome.top").getBoundingClientRect().bottom, b = document.querySelector(".chrome.bot").getBoundingClientRect().top; bs.style.top = t + "px"; bs.style.bottom = (innerHeight - b) + "px"; };
  addEventListener("resize", fitBs); fitBs();
  const showBrief = st => { fitBs(); const on = false; bs.classList.toggle("on", on); if (!on) return;
    bst.className = "bst p" + st.p; bsk.innerHTML = `<b>${esc(SECS[st.p - 1])}</b><span>Brief ${st.p}/4</span>`; };
  const NOTES = {"title": ["Cover", "Our cities are built to keep us moving. Every bench, plaza and street decides who gets to stop and who has to keep moving. The Atlas of Lingering looks at where the city makes room to stay, and where it doesn't."], "c-hero": ["The map", "[Pause]"], "overview": ["Overview", "The project asks one question: who gets to slow down? Through an Index of Lingering, fieldwork, and a speculative proposal, I look at where that need exists and what we might do about it. [Next]"], "brief1": ["Brief 1/4 · Question", "The project has four parts, tied together by one brief. The first is the question: \"Our cities are built to keep us moving, so I ask: who gets to slow down?\""], "c-photos": ["Observation", "This started with my summer research mapping sidewalk sheds, or scaffolding. They're built for construction safety, but they become a municipal loophole and also places to sit, wait and gather. In Midtown, designed plaza seating sits empty while workers gather by a food truck. In Central Harlem, people use stoops and 125th Street to meet, sell and linger. So I asked: how do we measure lingering, and who gets to do it?"], "c-define": ["Define", "Before that, I think it's important to define lingering. By lingering, I mean staying without asking permission, paying, or being asked to leave."], "brief2": ["Brief 2/4 · Index", "I do this \"through an Index of Lingering that maps where the need to linger outweighs the spaces designed for it…\""], "transition": ["Transition", "[Pause]"], "c-site": ["Two districts", "For this test, I compared two districts of similar size. Midtown has one of the highest numbers of designed public spaces, with 106 privately owned public spaces, or POPS, as well as parks. Central Harlem, in contrast, has no POPS, but an estimated 1,972 stoops, along with sheds and other adapted public spaces."], "c-workflow": ["Workflow", "I worked in four ways: mapping and computation to measure lingering, fieldwork and observation to see how it happens, analysis to read the two together, and a proposal that simulates an alternative policy."], "c-framework": ["Designed / Adapted", "I looked at two conditions: designed spaces, built to linger, like benches, parks and POPS, and adapted spaces, made to stay, like stoops, vendors and barbershops. People already linger in adapted spaces, but they aren't protected: a vendor can be moved along, while a private plaza can set its own rules."], "c-atlas": ["The atlas", "I mapped twelve layers of public data across both districts, every place at the same scale."], "c-index": ["Linger index", "[Click 1: Places] I started with every place, [Click 2: Designed] split into designed places, which give supply, [Click 3: Adapted] and adapted places, which give need. [Click 4: Radius] Each gets a five-minute-walk halo [Click 5: Scale] and is scaled from 0 to 1. [Click 6: Index] The index is need times what's missing: one minus supply. High need with little designed gives a high score, and high need with plenty designed gives a low one. The highest hexagon is set to 100. The darkest ones are where the need to linger is highest and the least is designed for it."], "c-compare": ["Results", "The results vary across both districts, but Central Harlem has more spaces with a higher Linger Index, indicating a greater need to linger with little infrastructure designed to support it."], "c-network": ["Network analysis · optional", "Next, I want to test whether these adapted spaces are isolated points or a network the city doesn't recognize."], "brief3": ["Brief 3/4 · Fieldwork", "The second part is qualitative observation."], "c-walks": ["Field walks", "The index shows where the need is, not how people use these spaces. So I walked places with a higher and a lower index and photographed the infrastructure I found."], "c-obs-matrix": ["Designed / Adapted", "Each object was found in a particular place. I took that place's score on the mapped Linger Index, then judged subjectively whether the object is designed or adapted."], "c-qualitative": ["Field observation", "I started to categorize these images in two layers: first, compared against the mapped Linger Index, and second, through my own subjective analysis."], "c-qual-diagrams": ["Two nodes", "Two places in Midtown, both free, both with a clear place to sit. The plaza tables score 9: designed for staying, mostly empty. The ledge scores 77: nobody designed it as a seat, but workers sat there by the food truck without paying or asking."], "c-fieldwork": ["Metrics", "From my own walks and subjective analysis, I saw a pattern. It's a simplification, but a higher index may show more adapted objects, while a lower index shows more designed ones, like plaza seating or a residents-only sign. It's a first reading, so how do we use it next?"], "brief4": ["Brief 4/4 · Care", "\"…so that what is made visible is protected, what is missing is explored, and what is learned becomes policy and speculative alternatives for building infrastructure with care.\""], "c-tops": ["TOPS", "[Click 1: closed cover] This atlas is a small, simplified test of a new way to evaluate everyday spaces. As a speculative policy proposal, I imagine TOPS, Temporary Open Public Space, which turns the sidewalk shed's loophole into a rule for public space.", "[Click 2: the cover flips open to the brief page and the loophole map] TOPS borrows from the logic of POPS, or privately owned public spaces, where developers are incentivized to provide public space in exchange for additional floor area. TOPS uses an existing municipal loophole, where building owners often choose to pay permit renewal fees rather than complete repairs, incentivizing them to provide temporary public space in exchange for reduced renewal fees."], "c-simulation": ["Simulation · TOPS", "[Click 1 to reach this page] The rules come from the Linger Index and the observation matrix. A shed on a street with an index of 60 or more hosts a kit that gives people a place to linger. The higher the index, the more the kit provides. Hosting a kit lowers the permit renewal fee. Staying up past the permitted time raises it, and that extra money pays for the kits.", "[Click 2] Here's how I imagined a sidewalk shed hosting a kit. The Linger Index shows which sheds qualify, and the observation matrix starts to show what the kit holds. At Lenox Avenue and 130th Street, where the Linger Index is one of the highest, the kit would support the lingering already happening there."], "c-closing": ["Closing", "I started under a sidewalk shed, never meant for lingering, that became a place to stay anyway. The city already makes room to linger, but it's hidden in loopholes and neglect. [Pause] What if a speculative policy made it visible, and kept it?"], "c-colloquium-3": ["Colloquium III", "As next steps, I see three directions. First, a more comprehensive atlas: a larger scale, refined metrics, and a more concrete way of measuring lingering. Second, speculative policies like TOPS, which start from where people already stay and work with the loopholes already in the city's infrastructure. Third, simulations to test those possibilities against the city's existing rules. People already find places to linger, whether a place was designed for it or not. So how do we make room for it, and give people places to stay, thoughtfully?"]};
  const notesEl = document.getElementById("notes");
  const noteKey = st => st.mapStop && !st.tr ? "mapzoom" : st.tr ? "transition" : st.card ? st.card.id : st.p ? "brief" + st.p : st.ov ? "overview" : "title";
  // presenter notes open in a separate window (drag it to the laptop screen); the projected deck never shows them
  const chan = "BroadcastChannel" in window ? new BroadcastChannel("atlas-notes") : null;
  let lastNote = { t: "", p: [], i: 0, n: STOPS.length };
  const showNotes = i => { const n = NOTES[noteKey(STOPS[i])]; lastNote = { t: n ? n[0] : STOPS[i].n, p: n ? n.slice(1) : [], i: i + 1, n: STOPS.length }; if (chan) chan.postMessage(lastNote); };
  if (chan) chan.onmessage = e => { if (e.data === "hello") chan.postMessage(lastNote); };
  const PW = `<!doctype html><meta charset="utf-8"><title>Presenter notes</title><style>body{margin:0;background:#1F3550;color:#F5F2EA;font:26px/1.5 "Hanken Grotesk",Arial,sans-serif;padding:28px 34px}#c{font:13px "Courier New",monospace;color:#E8BCC9;letter-spacing:.08em}h1{font-size:15px;text-transform:uppercase;letter-spacing:.08em;color:#E8BCC9;margin:14px 0 12px}p{margin:0 0 16px}p.t{background:#3a2c43;border-left:5px solid #C46682;padding:8px 12px}.ps{background:#A85C5C;color:#F5F2EA;font-weight:700;padding:1px 10px;border-radius:4px}</style><div id="c"></div><h1 id="h"></h1><div id="b"></div><script>const E=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[c]).split("[Pause]").join("<span class=ps>[Pause]</span>");const ch=new BroadcastChannel("atlas-notes");ch.onmessage=e=>{const d=e.data;if(!d||!d.p)return;document.getElementById("c").textContent=d.i+" / "+d.n;document.getElementById("h").textContent=d.t;document.getElementById("b").innerHTML=d.p.map(x=>x.startsWith("!!")?"<p class=t>"+E(x.slice(2))+"</p>":"<p>"+E(x)+"</p>").join("")};ch.postMessage("hello")<\/script>`;
  const openNotes = () => { const w = window.open("", "atlasNotes", "width=560,height=720"); if (!w) return; if (!w.document.getElementById("b")) { w.document.open(); w.document.write(PW); w.document.close(); } else if (chan) chan.postMessage(lastNote); w.focus(); };
  document.getElementById("nb").onclick = openNotes;
  function setState(i) {
    const st = STOPS[i]; cur = i;
    document.body.classList.toggle("oncover", i === 0);
    document.documentElement.style.setProperty("--prog", (i / Math.max(1, STOPS.length - 1) * 100).toFixed(2) + "%");
    world.classList.toggle("dim", !!st.card && !!st.sec);
    world.classList.toggle("hlm", !!st.sec);
    titleEl.classList.toggle("mapon", !!st.mapStop);
    titleEl.classList.toggle("morph", !!st.morph);
    document.querySelectorAll(".bp").forEach(sp => sp.classList.toggle("cur", +sp.dataset.p === st.sec));
    links.querySelectorAll(".cone").forEach(g => g.style.opacity = !st.sec || +g.dataset.s === st.sec ? 1 : .25);
    cards.forEach(c => { c.classList.toggle("sec-on", +c.dataset.sec === st.sec); c.classList.toggle("cur", c === st.card); });
    const sameCard = prevCard === st.card; prevCard = st.card;
    if (st.card && !sameCard) { st.card.classList.remove("in"); setTimeout(() => st.card.classList.add("in"), 250); }
    document.querySelectorAll(".card[data-reveal]").forEach(c => { if (c === st.card && st.rv != null) c.dataset.rv = st.rv; else delete c.dataset.rv; });
    if (st.step != null) indexStep(st.step);
    if (st.card !== aw.closest(".card")) atlasOff();
    [...prog.children].forEach((b, j) => b.classList.toggle("on", j + 1 === st.sec));
    [...toprail.children].forEach((seg, j) => seg.classList.toggle("on", !!st.sec && Math.floor(j / 5) === st.sec - 1));
    if (hexrail) [...hexrail.children].forEach((h, j) => { h.classList.toggle("past", j < i); h.classList.toggle("cur", j === i); });
    whereEl.textContent = `${st.n}  ·  ${i + 1} / ${STOPS.length}`; showNotes(i);
    showBrief(st);
  }
  cards.forEach(c => c.classList.add("in"));
  links.querySelectorAll(".cone").forEach(g => g.style.transition = "opacity .8s");
  refit(); render();
  new ResizeObserver(() => { refit(); render(); }).observe(view);

  view.addEventListener("wheel", e => { e.preventDefault(); moveTo(tTarget + (e.deltaY + e.deltaX) * 0.0022); }, { passive: false });
  let touchY = null, sx = 0, sy = 0, horiz = false;
  view.addEventListener("touchstart", e => { touchY = e.touches[0].clientY; sx = e.touches[0].clientX; sy = touchY; horiz = false; }, { passive: true });
  view.addEventListener("touchmove", e => { if (touchY == null) return; const dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
    if (!horiz && Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.3) horiz = true;
    if (horiz) return;
    moveTo(tTarget + (touchY - e.touches[0].clientY) * 0.006); touchY = e.touches[0].clientY; }, { passive: true });
  view.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - sx; if (horiz && Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); horiz = false; touchY = null; }, { passive: true });

  world.addEventListener("click", e => {
    const c = e.target.closest(".card");
    if (c && !c.classList.contains("cur")) { e.preventDefault(); e.stopPropagation(); go(STOPS.findIndex(s => s.card === c)); return; }
    const sb = e.target.closest("#stepl button"); if (sb) { go(STOPS.findIndex(s => s.card && s.card.id === "c-index" && s.step === +sb.dataset.k)); return; }
    const sp = e.target.closest(".bp"); if (sp) { go(STOPS.findIndex(s => s.p === +sp.dataset.p && !s.card)); return; }
    if (e.target.closest("#title")) go(0);
  }, true);
  prog.addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) go(STOPS.findIndex(s => s.p === +b.dataset.go)); });
  document.getElementById("prev").onclick = () => step(-1);
  document.getElementById("next").onclick = () => step(1);
  document.getElementById("ovb").onclick = () => go(STOPS[cur].ov ? 0 : 2);

  const lb = document.getElementById("lb"), lbz = document.getElementById("lbz");
  document.addEventListener("click", e => {
    const ph = e.target.closest(".ph"); if (!ph || !ph.closest(".card.cur")) return;
    const img = ph.querySelector("img"); lb.classList.add("on");
    zoomer(lbz, ph.dataset.full, img.naturalWidth / img.naturalHeight || 1.33);
  });
  const closeLb = () => lb.classList.remove("on");
  lb.querySelector(".x").onclick = closeLb;

  addEventListener("keydown", e => {
    if (lb.classList.contains("on")) { if (e.key === "Escape") closeLb(); return; }
    if (e.target.closest && e.target.closest("input")) return;
    if (["ArrowDown", "ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); step(1); }
    else if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); step(-1); }
    else if (e.key === "o" || e.key === "O" || e.key === "Escape") go(STOPS[cur].ov ? 0 : 2);
    else if (e.key === "n" || e.key === "N") openNotes();
    else if (e.key === "Home") go(0); else if (e.key === "End") go(STOPS.length - 1);
  });
}
