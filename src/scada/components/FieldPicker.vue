<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{ id: string; label: string; value?: string; fields?: string[]; source?: string }>()
const emit = defineEmits<{ change: [field: string] }>()
const manual = ref(false)
watch([() => props.source, () => props.id], () => { manual.value = false })
function select(event: Event) {
  manual.value = false
  emit('change', (event.target as HTMLSelectElement).value)
}
</script>

<template>
  <div class="field-picker">
    <select v-if="fields?.length" :id="id" :aria-label="label" class="native-select"
      :value="value || ''" :title="value" @change="select">
      <option value="">请选择字段</option>
      <option v-if="value && !fields.includes(value)" :value="value">{{ value }}</option>
      <option v-for="field in fields" :key="field" :value="field">{{ field }}</option>
    </select>
    <button v-if="fields?.length" type="button" :aria-expanded="manual" @click="manual = !manual">
      {{ manual ? '收起手动输入' : '手动输入路径' }}
    </button>
    <input v-if="manual || !fields?.length" :id="fields?.length ? id + '-manual' : id"
      class="native-input" :aria-label="label + '手动输入'" :value="value || ''"
      placeholder="例如 devices[id=P01].rpm"
      @input="emit('change', ($event.target as HTMLInputElement).value.trim())" />
    <small v-if="source && !fields?.length">可手动填写，或在数据源中测试并识别字段。</small>
  </div>
</template>

<style scoped>
.field-picker { display:grid; grid-template-columns:minmax(0,1fr); gap:5px; min-width:0 }
.field-picker select { text-overflow:ellipsis; min-width:0 }
.field-picker button { justify-self:end; padding:2px 0; color:#0f6cbd; font-size:12px; background:none; border:0; cursor:pointer }
</style>
