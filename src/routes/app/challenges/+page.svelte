<script lang="ts">
  import { Modal } from "$lib/components";
  // import * as api from "$lib/remote/api.remote";
  import * as base from "$lib/remote/base.remote";

  const records = base.getUser({
    limit: 10,
  });
  // const challenges = $derived(api.get(["challenges", {}]));
  // const categories = $derived(
  //   challenges.current?.data?.map((challenge) => challenge.category) || [],
  // );
  // let activeCategory = $state();

  // const filteredChallenges = $derived(
  //   challenges.current?.data.filter(
  //     (challenge) => !activeCategory || challenge.category === activeCategory,
  //   ) || [],
  // );

  // type Challenge = (typeof filteredChallenges)[number];
  // let forms: {
  //   challenge?: Challenge;
  // } = $state({});
</script>

<form
  {...base.saveUser.enhance(async ({ form, data, submit }) => {
    try {
      await submit();
      // console.log(data);
      form.reset();

      console.log("Successfully published!");
    } catch (error) {
      console.log("Oh no! Something went wrong");
    }
  })}
>
  <input
    type="text"
    name="_table"
    class="input"
    placeholder="Type here"
    value="users"
  />
  <fieldset class="fieldset">
    <legend class="fieldset-legend">What is your name?</legend>
    <input type="text" name="name" class="input" placeholder="Type here" />
    <p class="label">Optional</p>
  </fieldset>
  <label class="floating-label">
    <span>Your Email</span>
    <input
      {...base.saveUser.fields.email.as("email")}
      class="input input-md"
      placeholder="aaa"
    />

    <!-- <input type="text" placeholder="mail@site.com" class="input input-md" /> -->
    <!-- <input type="text" placeholder="mail@site.com" class="input input-md" /> -->
  </label>
  <button class="btn btn-primary">Save</button>
</form>
<pre class="text-xs">{JSON.stringify(await records, null, 2)}</pre>
<!-- <div class="flex justify-between items-center">
  <h3 class="text-xl font-bold">
    <iconify-icon icon="bx:bxs-zap"></iconify-icon>
    Challenges
  </h3>
  <form class="filter">
    <input class="btn btn-square" type="reset" value="×" />
    {#each categories as category}
      <input
        class="btn"
        type="radio"
        name="frameworks"
        aria-label={category}
        value={category}
        bind:group={activeCategory}
      />
    {/each}
  </form>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
  {#each filteredChallenges as challenge}
    <button
      class="card bg-base-100 shadow-sm hover:bg-base-300 cursor-pointer"
      onclick={() => {
        forms.challenge = challenge;
      }}
    >
      <div class="card-body">
        <span class="badge badge-xs badge-accent">{challenge.category}</span>
        <div class="flex justify-between">
          <h2 class="text-3xl font-bold">{challenge.name}</h2>
          <span class="text-xl">{challenge.points}</span>
        </div>
      </div>
    </button>
  {/each}
</div>

<Modal bind:data={forms.challenge}>
  <h3 class="text-lg font-bold">Hello!</h3>
  <form {...api.save}>
    <label>
      <input {...api.save.fields.test.as("text")} /> Coba
    </label>
  </form>
</Modal> -->
