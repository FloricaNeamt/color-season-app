<template>
  <main class="pa-4">
    <h1 class="text-h4 mb-6">{{ selectedSeason ? selectedSeason.name : 'Selectează un subanotimp' }}</h1>

    <v-row v-if="selectedSeason" class="d-flex flex-wrap" style="max-height: 500px; overflow-y: auto;">
      <v-col
        v-for="(color, index) in selectedSeason.colors"
        :key="index"
        cols="2"
        class="pa-2"
      >
        <v-sheet
          :color="color"
          height="60"
          rounded="lg"
          class="d-flex align-center justify-center"
          elevation="4"
          :class="{'elevation-12': selectedColor === color}"
          style="cursor: pointer;"
          @click="selectColor(color)"
          :title="color"
        >
          <v-icon v-if="selectedColor === color" color="white">mdi-check</v-icon>
        </v-sheet>
      </v-col>
    </v-row>

    <p v-else class="text-center text-subtitle-1">
      Alege un subanotimp pentru a vedea paleta de culori.
    </p>
  </main>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

interface SeasonType {
  id: string
  name: string
  season: string
  colors: string[]
}

const props = defineProps<{
  selectedSeason: SeasonType | null
}>()

const emit = defineEmits(['colorSelected'])

const selectedColor = ref<string | null>(null)

watch(
  () => props.selectedSeason,
  () => {
    selectedColor.value = null
  }
)

function selectColor(color: string) {
  selectedColor.value = color
  emit('colorSelected', color)
}
</script>
