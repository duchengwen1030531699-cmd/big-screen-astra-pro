<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';
import ScreenCanvas from './ScreenCanvas.vue';
import { fitScale } from '../layout.js';
import { provideAstraContext } from '../../sdk/context.js';
const props = defineProps({
  project: Object,
  playing: { default: true },
  assets: Object,
  publicSlug: String,
  mode: String,
  variables: Object,
  request: Function,
  transformResponse: Function,
  assetBaseUrl: String,
  storage: Object,
  registry: Object,
  components: Object,
  resolveComponent: Function,
});
const emit = defineEmits(['widget-action', 'ready']);
provideAstraContext({
  request: props.request,
  transformResponse: props.transformResponse,
  assetBaseUrl: props.assetBaseUrl,
  storage: props.storage,
  registry: props.registry,
  components: props.components,
  resolveComponent: props.resolveComponent,
});
const localVariables = ref({});
const host = ref(),
  canvas = ref(),
  size = ref({ w: 1920, h: 1080 });
let observer;
const mergedProject = computed(() => props.project ? {
  ...props.project,
  variables: { ...(props.project.variables || {}), ...(props.variables || {}), ...localVariables.value },
} : props.project);
const scale = computed(() =>
  fitScale(
    mergedProject.value.width,
    mergedProject.value.height,
    size.value.w,
    size.value.h,
    props.mode || mergedProject.value.fit
  )
);
function refresh(nodeId) {
  const rt = canvas.value?.runtime;
  if (!rt || !mergedProject.value) return;
  if (nodeId) {
    const target = mergedProject.value.nodes?.find((n) => n.id === nodeId);
    if (target) rt.refresh(target);
    return;
  }
  rt.sourceRuntime.refreshAll();
}
function setVariables(vars) {
  if (vars && typeof vars === 'object') localVariables.value = { ...localVariables.value, ...vars };
}
function refreshSource(id) { canvas.value?.runtime?.sourceRuntime.refresh(id); }
function setSourceData(id, payload) {
  return canvas.value?.runtime?.publish(id, payload) ?? false;
}
function getRuntime() {
  return canvas.value?.runtime;
}
defineExpose({ refresh, refreshSource, setVariables, setSourceData, getRuntime });
onMounted(() => {
  observer = new ResizeObserver(
    ([entry]) => (size.value = { w: entry.contentRect.width, h: entry.contentRect.height })
  );
  observer.observe(host.value);
  emit('ready', { refresh, refreshSource, setVariables, setSourceData, getRuntime });
});
onBeforeUnmount(() => observer?.disconnect());
</script>
<template>
  <div ref="host" class="aw-player-host">
    <div
      class="aw-player-scaled"
      :style="{
        width: mergedProject.width * scale.x + 'px',
        height: mergedProject.height * scale.y + 'px',
      }"
    >
      <ScreenCanvas
        ref="canvas"
        :project="mergedProject"
        :playing="playing"
        :assets="assets"
        :public-slug="publicSlug"
        :request="request"
        :transform-response="transformResponse"
        :asset-base-url="assetBaseUrl"
        :components="components"
        :resolve-component="resolveComponent"
        :interactive="true"
        :style="{ transform: `scale(${scale.x},${scale.y})` }"
        @widget-action="emit('widget-action', $event)"
      />
    </div>
  </div>
</template>
