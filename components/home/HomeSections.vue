<script setup lang="ts">
  import HomeBelief from "~/components/home/HomeBelief.vue"
  import HomeContact from "~/components/home/HomeContact.vue"
  import HomeCta from "~/components/home/HomeCta.vue"
  import HomeProblem from "~/components/home/HomeProblem.vue"
  import HomeQuality from "~/components/home/HomeQuality.vue"
  import HomeQuotes from "~/components/home/HomeQuotes.vue"
  import HomeStats from "~/components/home/HomeStats.vue"
  import HomeSteps from "~/components/home/HomeSteps.vue"
  import HomeWhy from "~/components/home/HomeWhy.vue"
</script>

<template>
  <!-- Each section stays a direct child of main so the audit can measure it. -->
  <!-- eslint-disable vue/no-multiple-template-root -->
  <HomeStats />
  <HomeProblem />
  <HomeBelief />
  <HomeSteps />
  <HomeWhy />
  <HomeQuality />
  <HomeCta />
  <HomeQuotes />
  <HomeContact />
</template>
