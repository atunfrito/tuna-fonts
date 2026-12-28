<script>
  // El icono de la app; en Navidad, con gorro (ver lib/fiestas.js).
  import { enFiestas } from "../lib/fiestas.js";
  let { tam } = $props();
</script>

<span class="logo" style:width="{tam}px" style:height="{tam}px">
  <img src="/icon.svg" width={tam} height={tam} alt="" draggable="false" />
  {#if enFiestas()}
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <g transform="translate(66 12) rotate(22) scale(0.9)" stroke="rgba(27,26,25,0.28)" stroke-width="1.6" stroke-linejoin="round">
        <path d="M-27 -4C-23 -30 -8 -48 12 -48C28 -48 40 -36 42 -18C36 -26 28 -27 26 -20L28 -4Z" fill="#c8102e" />
        <rect x="-34" y="-9" width="68" height="18" rx="9" fill="#fff" />
        <circle cx="42" cy="-13" r="10" fill="#fff" />
      </g>
    </svg>
  {/if}
</span>

<style>
  .logo { position: relative; flex: none; display: block; pointer-events: none; }
  img { display: block; }
  svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
</style>
