if (!document.currentScript || !document.currentScript.src) {
    document.body.innerHTML = "External JavaScript file required.";
    throw new Error("Inline script not allowed.");
}

async function generateFlag() {

    if (location.protocol !== "http:" && location.protocol !== "https:") {
        const o = document.getElementById("output");
        o.innerText = "Spusťte stránku přes HTTP server.";
        return;
    }

    function c() {
        return [88,72,84,85,73,80,52,50,57,71,82]
            .map(x => String.fromCharCode(x))
            .join("");
    }

    const k = c();
    const s = "v9sT_2026_internal";

    const t = Date.now().toString();
    const d = new TextEncoder().encode(t + s);

    const h = await crypto.subtle.digest("SHA-256", d);
    const a = Array.from(new Uint8Array(h));
    const x = a.map(b => b.toString(16).padStart(2, "0")).join("");

    const f = `FLAG{${k}$${x.substring(0,8)}}`;

    const o = document.getElementById("output");
    o.innerText = f;

    const e = document.createElement("div");
    e.innerText = "👍";
    e.style.fontSize = "40px";
    o.appendChild(document.createElement("br"));
    o.appendChild(e);
}
