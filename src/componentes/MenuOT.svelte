<script module>
  // Lo que se escribe para enseñar cada función: algo en lo que se note.
  const DEMOS = {
    smcp: ['"smcp"', "Atún"],
    c2sc: ['"c2sc"', "ATÚN"],
    onum: ['"onum"', "1234567890"],
    lnum: ['"lnum"', "1234567890"],
    tnum: ['"tnum"', "1117"],
    pnum: ['"pnum"', "1117"],
    liga: ['"liga"', "fi fl ffi"],
    dlig: ['"dlig"', "ct st Th"],
    swsh: ['"swsh"', "Rag Quim"],
    salt: ['"salt"', "agy RQ&"],
    ss: ['"ss01", "ss02", "ss03"', "agy RQ&"],
    frac: ['"frac"', "1/2 3/4"],
    zero: ['"zero"', "100"],
  };
</script>

<script>
  // Las funciones OpenType de una familia, cada una escrita con la propia fuente.
  // Sale del botón «OT» de la tarjeta. Mismo aspecto que el menú del clic derecho.
  import { t } from "../lib/i18n.svelte.js";

  let { x, y, f, estilo, oncerrar } = $props();
  const rasgos = $derived(Object.keys(DEMOS).filter((r) => f.rasgos?.includes(r)));

  // Alineado con el borde derecho del botón; si no cabe debajo, sube.
  let caja = $state();
  let pos = $state({ left: x, top: y });
  $effect(() => {
    if (!caja) return;
    const r = caja.getBoundingClientRect();
    pos = { left: Math.max(8, Math.min(x - r.width, innerWidth - r.width - 8)), top: Math.max(8, Math.min(y, innerHeight - r.height - 8)) };
  });
</script>

<svelte:window onkeydown={(e) => e.key === "Escape" && oncerrar()} onblur={oncerrar} />
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class="fondo" onclick={oncerrar} onwheel={oncerrar} oncontextmenu={(e) => (e.preventDefault(), oncerrar())}></div>
<div class="menu" bind:this={caja} style:left="{pos.left}px" style:top="{pos.top}px" role="dialog" aria-label={t("rasgos.titulo", { n: rasgos.length })}>
  <span class="tit">{t("rasgos.titulo", { n: rasgos.length })}</span>
  {#each rasgos as r (r)}
    <div class="rasgo" title={t("ras." + r + "Pista")}>
      <span class="n">{t("ras." + r)}</span>
      <span class="demo" style:font-family={estilo.familia} style:font-weight={estilo.peso} style:font-style={estilo.cursiva ? "italic" : "normal"} style:font-feature-settings={DEMOS[r][0]}>{DEMOS[r][1]}</span>
    </div>
  {/each}
</div>

<style>
  .fondo { position: fixed; inset: 0; z-index: 30; }
  .menu {
    position: fixed;
    z-index: 31;
    width: 290px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    scrollbar-width: thin;
    display: flex;
    flex-direction: column;
    padding: 5px;
    border-radius: 12px;
    background: var(--win);
    color: var(--ink);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.18), 0 0 0 1px var(--line2);
    animation: tf-up 0.12s ease-out;
  }
  .tit { padding: 6px 10px 4px; font: 600 var(--fs-meta) var(--sans); letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink3); }
  .rasgo { flex: none; min-height: 32px; padding: 0 10px; border-radius: 7px; display: flex; align-items: center; gap: 12px; }
  .rasgo:hover { background: var(--hov); }
  .n { flex: 1; min-width: 0; font-size: var(--fs-small); font-weight: 500; color: var(--ink2); }
  .demo { flex: none; max-width: 130px; overflow: hidden; white-space: nowrap; font-size: 19px; line-height: 1.5; }
</style>
