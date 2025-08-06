<template>
  <div
    class="m-auto p-8 bg-white rounded-xl shadow-lg flex flex-col items-center max-w-md"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="h-16 w-16 mb-4 text-blue-500"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M4 12h16M12 4v8m0 0l-3-3m3 3l3-3"
      />
    </svg>
    <label
      for="fileInput"
      class="cursor-pointer px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
    >
      Încarcă o poză (portret)
    </label>
    <input
      type="file"
      id="fileInput"
      accept="image/*"
      class="hidden"
      @change="onFileChange"
    />
    <p class="mt-3 text-gray-500 text-center max-w-xs">
      Alege o fotografie cu portretul tău pentru a începe analiza culorilor.
    </p>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['fileSelected'])

const onFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    emit('fileSelected', target.files[0])
  }
}
</script>
