<script lang="ts">
  let { children, data = $bindable(), closeable = true } = $props();

  function handleClose(event: KeyboardEvent) {
    if (event.key === "Escape") {
      if (closeable) {
        data = undefined;
      }
    }
  }
</script>

<svelte:window onkeydown={handleClose} />;

{#if data}
  <dialog class="modal modal-open">
    <div class="modal-box">
      {@render children()}
      <!-- <h3 class="text-lg font-bold">Hello!</h3>
      <p class="py-4">Press ESC key or click the button below to close</p>
      <div class="modal-action">
        <button class="btn" onclick={() => (data = false)}>Close</button>
      </div> -->
    </div>
  </dialog>
{/if}
