<template>
  <div class="flex-1 flex justify-center items-center bg-white p-4">
    <v-stage
      ref="stageRef"
      :config="{ width: stageWidth, height: stageHeight }"
      @mousedown="startDrawing"
      @mouseup="endDrawing"
    >
    <v-layer>
  <v-image
    v-if="image"
    :config="{
      image: image,
      width: stageWidth,
      height: stageHeight,
    }"
  />
  
  <v-rect
    v-if="currentSelection"
    :config="{
      x: currentSelection.x,
      y: currentSelection.y,
      width: currentSelection.width,
      height: currentSelection.height,
      stroke: selectedColor|| 'blue',
      strokeWidth: 2,
      dash: [6, 4],
    }"
  />

  <v-rect
    v-for="(rect, index) in rectangles"
    :key="index"
    :config="{
      x: rect.x,
      y: rect.y,
      width: rect.width,
      height: rect.height,
      fill: selectedColor || 'transparent',
      stroke: selectedColor|| 'blue',
      strokeWidth: selectedRectIndex === index ? 3 : 1,
      dash: selectedRectIndex === index ? [6, 4] : []
    }"
    @click="selectRect(index)"
  />
</v-layer>

     
    </v-stage>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

const props = defineProps<{
  file: File,
  selectedColor: string | null
}>()

const image = ref<HTMLImageElement | null>(null)
const stageRef = ref()
const stageWidth = ref(0)
const stageHeight = ref(0)

const rectangles = ref<Array<{ x: number; y: number; width: number; height: number; fill: string | null }>>([])
const selectedRectIndex = ref<number | null>(null)

const isDrawing = ref(false)
const startX = ref(0)
const startY = ref(0)
const currentSelection = ref<{ x: number; y: number; width: number; height: number } | null>(null)

function resizeToFitContainer(imgWidth: number, imgHeight: number) {
  const maxWidth = window.innerWidth * 0.3
  const maxHeight = window.innerHeight * 0.7

  const widthRatio = maxWidth / imgWidth
  const heightRatio = maxHeight / imgHeight
  const scale = Math.min(widthRatio, heightRatio)

  stageWidth.value = imgWidth * scale
  stageHeight.value = imgHeight * scale
}

onMounted(() => {
  const img = new Image()
  img.onload = () => {
    image.value = img
    resizeToFitContainer(img.width, img.height)

    const stage = stageRef.value.getStage()
    stage.on('mousemove', () => {
      if (!isDrawing.value) return
      const pos = stage.getPointerPosition()
      if (!pos) return
      currentSelection.value = {
        x: startX.value,
        y: startY.value,
        width: pos.x - startX.value,
        height: pos.y - startY.value,
      }
    })
  }
  img.src = URL.createObjectURL(props.file)
})

function startDrawing(e: MouseEvent) {
  const stage = (e.target as any).getStage()
  const pos = stage.getPointerPosition()
  if (!pos) return
  isDrawing.value = true
  startX.value = pos.x
  startY.value = pos.y
  currentSelection.value = {
    x: pos.x,
    y: pos.y,
    width: 0,
    height: 0,
  }
}

function endDrawing() {
  isDrawing.value = false
  if (currentSelection.value) {
    rectangles.value.push({
      ...currentSelection.value,
      fill: props.selectedColor || null,
    })
    selectedRectIndex.value = rectangles.value.length - 1
    currentSelection.value = null
  }
}

watch(
  () => props.selectedColor,
  (newColor) => {
    if (selectedRectIndex.value !== null && newColor) {
      rectangles.value[selectedRectIndex.value].fill = newColor
    }
  }
)

// Functie pentru selectare dreptunghi la click
function selectRect(index: number) {
  selectedRectIndex.value = index
}

</script>


<style scoped>
canvas {
  border: 1px solid #ccc;
}
</style>
