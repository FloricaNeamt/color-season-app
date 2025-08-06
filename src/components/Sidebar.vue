<template>
  <aside class="w-72 bg-white p-6 border-r shadow-lg overflow-y-auto max-h-screen">
    <h2 class="text-2xl font-bold mb-6 text-blue-700 border-b pb-2">
      Palete de culori
    </h2>
    <div v-for="seasonGroup in groupedSeasons" :key="seasonGroup.season" class="mb-6">
      <h3 class="font-semibold text-gray-700 mb-2 border-b pb-1">{{ seasonGroup.season }}</h3>
      <ul class="ml-3 space-y-1">
        <li
          v-for="sub in seasonGroup.subseasons"
          :key="sub.id"
          @click="$emit('seasonSelected', sub)"
          :class="[
            'cursor-pointer px-3 py-2 rounded-lg transition',
            selectedSeason?.id === sub.id
              ? 'bg-blue-200 font-semibold text-blue-900 shadow-inner'
              : 'hover:bg-blue-100 hover:text-blue-700'
          ]"
        >
          {{ sub.name }}
        </li>
      </ul>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface SeasonType {
  id: string
  name: string
  season: string
  colors: string[]
}

const props = defineProps<{
  seasons: SeasonType[]
  selectedSeason: SeasonType | null
}>()

const emit = defineEmits(['seasonSelected'])

const groupedSeasons = computed(() => {
  const groups: { season: string; subseasons: SeasonType[] }[] = []
  const map = new Map<string, SeasonType[]>()

  props.seasons.forEach(season => {
    if (!map.has(season.season)) {
      map.set(season.season, [])
    }
    map.get(season.season)!.push(season)
  })

  map.forEach((subseasons, season) => {
    groups.push({ season, subseasons })
  })

  return groups
})
</script>
