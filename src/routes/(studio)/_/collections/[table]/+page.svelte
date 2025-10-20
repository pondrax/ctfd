<script lang="ts">
  import { page } from "$app/state";
  import * as api from "$lib/remote/api.remote";
  import Paging from "./paging.svelte";

  const schema = await api.schema();

  const table = $derived(page.params.table);

  let recordsQuery = $state({
    offset: 0,
  });
  const records = $derived(
    api.get([
      //@ts-expect-error
      table,
      recordsQuery,
    ]),
  );
  const columns = $derived(Object.keys(records.current?.data.at(0) || {}));

  let selections = $state([]);
</script>

<div class="drawer lg:drawer-open">
  <input id="sidebar" type="checkbox" class="drawer-toggle" />
  <div class="drawer-content flex flex-col bg-base-100">
    <!-- Page content here -->
    <div>
      <label for="sidebar" class="btn drawer-button lg:hidden text-xl">
        <iconify-icon icon="bx:menu-alt-left"></iconify-icon>
      </label>
    </div>

    <div class="p-5 flex flex-col gap-3">
      <div class="flex justify-between">
        <h3 class="text-xl flex items-center gap-2">
          <iconify-icon icon="bx:data"></iconify-icon>
          {table}
        </h3>
        <div class="flex items-center gap-3">
          <Paging bind:query={recordsQuery} meta={records.current} />
        </div>
      </div>

      <div class="overflow-auto max-h-[calc(100vh-160px)]">
        <table class="table table-xs table-pin-rows table-pin-cols">
          <thead>
            <tr>
              <th class="z-1">
                <input
                  type="checkbox"
                  class="checkbox"
                  bind:group={selections}
                  value={records.current?.data}
                />
              </th>
              {#each columns as field}
                <th>{field}</th>
              {/each}
            </tr>
          </thead>
          <tbody>
            {#each records.current?.data as record}
              <tr>
                <th class="bg-base-100">
                  <input
                    type="checkbox"
                    class="checkbox"
                    bind:group={selections}
                    value={record}
                  />
                </th>
                {#each columns as field}
                  <td>{(record as any)[field]}</td>
                {/each}
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <div class="drawer-side">
    <label for="sidebar" aria-label="close sidebar" class="drawer-overlay"
    ></label>
    <div class="bg-base-200 min-h-full flex w-80">
      <div class="shadow w-10">
        <!-- <img src="/logo.svg" alt="favicon" /> -->
        <iconify-icon icon="bx:data" class="text-4xl"></iconify-icon>
      </div>

      <div class="flex flex-col gap-2 py-5 grow">
        <div class="px-5">Collections</div>
        <ul class="menu p-3 w-full">
          <!-- Sidebar content here -->
          {#each schema as tableName}
            <li><a href={`/_/collections/${tableName}`}>{tableName}</a></li>
          {/each}
        </ul>
      </div>
    </div>
  </div>
</div>
