<script lang="ts">
  import { page } from "$app/state";
  import { api } from "$lib/remote";

  const schema = await api.getSchema();

  const table = $derived(page.params.table);
  const records = $derived(
    api.getMany([
      //@ts-expect-error
      table,
      {
        limit: 5,
      },
    ]),
  );
  const columns = $derived(Object.keys(records.current?.data.at(0) || {}));

  let selections = $state([]);
</script>

<div class="drawer lg:drawer-open">
  <input id="sidebar" type="checkbox" class="drawer-toggle" />
  <div class="drawer-content flex flex-col">
    <!-- Page content here -->
    <label for="sidebar" class="btn drawer-button lg:hidden">
      Open drawer
    </label>

    <div class="p-5 flex flex-col gap-3">
      <div class="flex justify-between">
        <h3 class="text-xl">
          <iconify-icon icon="bx:data"></iconify-icon>
          {table}
        </h3>
        <div>
          {JSON.stringify(records.current?.meta)}
        </div>
      </div>

      <div class="overflow-auto max-h-[calc(100vh-160px)]">
        <table class="table table-xs table-pin-rows table-pin-cols">
          <thead>
            <tr>
              <th>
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
    <ul class="menu bg-base-200 min-h-full w-80 p-4">
      <!-- Sidebar content here -->
      {#each schema as tableName}
        <li><a href={`/_/collections/${tableName}`}>{tableName}</a></li>
      {/each}
    </ul>
  </div>
</div>
