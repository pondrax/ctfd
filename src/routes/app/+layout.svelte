<script lang="ts">
  import { env } from "$env/dynamic/public";
  const { children } = $props();
</script>

<div class="navbar bg-base-100 shadow-sm">
  <div class="navbar-start">
    <a href="/app" class="btn btn-ghost text-xl">{env.PUBLIC_APP_NAME}</a>
    <div class="hidden lg:flex">
      <ul class="menu menu-horizontal px-1">
        <li><a href="/app/users">Users</a></li>
        <li><a href="/app/challenges">Challenges</a></li>
        <li><a href="/app/scoreboard">Scoreboard</a></li>
      </ul>
    </div>
    <div class="dropdown">
      <div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
        <iconify-icon icon="bx:menu-alt-left"></iconify-icon>
      </div>
      <ul
        tabindex="-1"
        class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
      >
        <li><a href="/users">Users</a></li>
        <li><a href="/app/challenges">Challenges</a></li>
        <li><a href="/app/scoreboard">Scoreboard</a></li>
      </ul>
    </div>
  </div>
  <div class="navbar-end">
    <a href="/app/profile" class="btn btn-ghost">Profile</a>
    <a href="/app/logout" class="btn btn-neutral" aria-label="logout">
      <iconify-icon icon="bx:log-out"></iconify-icon>
    </a>
  </div>
</div>

<div class="p-6">
  {@render children()}
</div>
