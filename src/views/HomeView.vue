<template>
  <v-container fluid class="min-h-screen bg-gray-50 pa-4">
    <ImageUploader v-if="!imageSelected" @fileSelected="handleFileSelected" />

    <template v-else>
      <v-row>
        <v-col>
          <Sidebar
            :seasons="seasons"
            :selectedSeason="selectedSeason"
            @seasonSelected="handleSeasonSelected"
          />
        </v-col>

        <v-col>
          <ColorPalette
            :selectedSeason="selectedSeason"
            @colorSelected="handleColorSelected"
          />
        </v-col>
        <VCol>
          <CanvasEditor
            v-if="uploadedImage"
            :file="uploadedImage"
            :selectedColor="selectedColor"
          />
        </VCol>
          
        
      </v-row>
    </template>
  </v-container>
</template>




<script setup lang="ts">
import { ref } from 'vue'
import seasonData from '../assets/data/seasonColors.json'
import ImageUploader from '../components/ImageUploader.vue'
import CanvasEditor from '../components/CanvasEditor.vue'
import Sidebar from '../components/Sidebar.vue'
import ColorPalette from '../components/ColorPalette.vue'

interface SeasonType {
  id: string
  name: string
  season: string
  colors: string[]
}

const seasons = ref<SeasonType[]>(seasonData)
const selectedSeason = ref<SeasonType | null>(null)
const imageSelected = ref(false)
const uploadedImage = ref<File | null>(null)
const selectedColor = ref<string | null>(null)

function handleFileSelected(file: File) {
  uploadedImage.value = file
  imageSelected.value = true
}

function handleSeasonSelected(season: SeasonType) {
  selectedSeason.value = season
  console.log('Season selected:', season)

}

function handleColorSelected(color: string) {
  selectedColor.value = color
  console.log('Culoare selectată:', color)
}
</script>
