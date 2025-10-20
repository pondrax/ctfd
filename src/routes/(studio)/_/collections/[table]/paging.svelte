<script lang="ts">
  type Props = {
    meta?: {
      start: number;
      end: number;
      limit: number;
      count: number;
      elapsed: number;
    };
    query: {
      limit?: number;
      offset: number;
    };
  };
  let { meta, query = $bindable() }: Props = $props();
</script>

<div class="text-xs">
  {meta?.start} - {meta?.end} of
  {meta?.count} Items &middot; {meta?.elapsed}ms
</div>
<div class="join">
  <button
    class="btn btn-sm join-item"
    aria-label="prev"
    disabled={meta?.start == 1}
    onclick={() => {
      if (meta) {
        query.offset = meta.start - meta.limit - 1;
      }
    }}
  >
    <iconify-icon icon="bx:chevron-left"></iconify-icon>
  </button>
  <button
    class="btn btn-sm join-item"
    aria-label="next"
    disabled={meta?.end == meta?.count}
    onclick={() => {
      if (meta) {
        query.offset = meta.end;
      }
    }}
  >
    <iconify-icon icon="bx:chevron-right"></iconify-icon>
  </button>
</div>
