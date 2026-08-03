<script>
  let { label = '', value = '', trend = '', trendColor = 'text-slate-400' } = $props();
</script>

<div class="bg-slate-950 p-3 rounded-xl border border-slate-800">
  <span class="text-[10px] text-slate-400 uppercase font-semibold">{label}</span>
  <div class="text-xl font-bold text-orange-400 font-mono mt-1">{value}</div>
  {#if trend}
    <span class="text-[10px] flex items-center gap-1 mt-0.5 {trendColor}">
      {#if trend.startsWith('+')}
        <i class="fa-solid fa-arrow-trend-up"></i>
      {/if}
      {trend}
    </span>
  {/if}
</div>
