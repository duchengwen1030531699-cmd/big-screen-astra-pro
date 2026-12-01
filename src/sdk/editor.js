/**
 * @fileoverview Astra 大屏可视化设计器导出入口（默认开启 embedded 内嵌保护模式）。
 */

import { defineComponent, h, ref } from 'vue';
import '../workbench/workbench.css';
import '../workbench/runtime/screen.css';
import '../workbench/runtime/sector.css';
import Workbench from '../workbench/Workbench.vue';

/**
 * 面向宿主 Vue 3 项目内嵌使用的大屏设计器组件（默认 `embedded: true`，不篡改宿主路由与全局滚动）。
 */
export const AstraWorkbench = defineComponent({
  name: 'AstraWorkbench',
  inheritAttrs: false,
  props: {
    embedded: { type: Boolean, default: true },
  },
  setup(props, { attrs, slots, expose }) {
    const inner = ref(null);
    expose({
      save: () => inner.value?.save?.(),
      getProject: () => inner.value?.getProject?.(),
      setProject: (p, opts) => inner.value?.setProject?.(p, opts),
      undo: () => inner.value?.undo?.(),
      redo: () => inner.value?.redo?.(),
      applyTemplate: (t) => inner.value?.applyTemplate?.(t),
      notify: (m) => inner.value?.notify?.(m),
      setUiTheme: (id) => inner.value?.setUiTheme?.(id),
    });
    return () => h(Workbench, { ...attrs, embedded: props.embedded, ref: inner }, slots);
  },
});

export { Workbench };
export { useWorkbench } from '../workbench/useWorkbench.js';
export * from './core.js';
