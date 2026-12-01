import { K as r, C as o, A as i } from "./chunks/context-DoCWroS7.js";
import { D as E, a as f, b as h, c as U, d as u, e as T, f as y, g as C, h as b, i as x, j as S, k as P, l as _, m as v, n as D, o as R, p as W, q as k, r as B, s as F, t as H, u as M, v as N, w as j, x as w, y as I, z as L, B as z, E as K, F as O, G, H as V, I as Y, J as q, L as J } from "./chunks/context-DoCWroS7.js";
import { AstraPlayer as n } from "./player.js";
import { A as l } from "./chunks/editor-C2WMBJuA.js";
import { _ as Q, u as Z } from "./chunks/editor-C2WMBJuA.js";
import { D as ee, U as ae, c as se, i as te, l as re, m as oe, r as ie, s as ne, t as le, u as me } from "./chunks/ui-themes-IJz7m062.js";
import { e as de, i as pe, a as ge, l as Ae, b as Ee, m as fe, n as he, p as Ue, r as ue, s as Te } from "./chunks/component-loader-DghWXccx.js";
import { _ as Ce, a as be, f as xe, i as Se, n as Pe, p as _e, u as ve } from "./chunks/ScreenPlayer-Bw5lWU4C.js";
function p(e = {}) {
  return {
    install(a) {
      const s = r(e);
      if (typeof e.assetBaseUrl == "string" && e.assetBaseUrl && o(e.assetBaseUrl), Array.isArray(e.widgets))
        for (const t of e.widgets)
          s.registry.registerWidget(t);
      a.provide(i, s), a.component("AstraPlayer", n), a.component("AstraWorkbench", l);
    }
  };
}
export {
  i as ASTRA_CONTEXT_KEY,
  n as AstraPlayer,
  l as AstraWorkbench,
  E as DEFAULT_EMBEDDED_FEATURES,
  f as DEFAULT_STANDALONE_FEATURES,
  ee as DEFAULT_UI_THEME,
  Ce as ScreenCanvas,
  be as ScreenPlayer,
  ae as UI_THEME_STORAGE_KEY,
  Q as Workbench,
  h as alignNodes,
  U as assetPath,
  u as backgroundStyles,
  T as borderStyles,
  y as bounds,
  C as catalog,
  b as chartTypes,
  p as createAstra,
  se as createHistoryManager,
  x as createHttpStorageAdapter,
  S as createIndexedDbStorageAdapter,
  P as createNode,
  _ as createWidgetRegistry,
  v as defaultRegistry,
  D as distributeNodes,
  de as extractComponentMeta,
  xe as fetchRows,
  R as fitScale,
  W as getAssetBaseUrl,
  k as getCatalog,
  B as getWidget,
  F as hasWidget,
  Se as interpolate,
  pe as isRemoteEsmUrl,
  ge as isUnsafeComponentPath,
  te as isValidUiTheme,
  Ae as listAvailableComponents,
  H as listCustomWidgets,
  Ee as loadAvailableComponents,
  re as loadSavedUiTheme,
  oe as makeProject,
  fe as matchComponentEntry,
  M as migrateProject,
  he as normalizeComponentPath,
  Pe as normalizeRows,
  Ue as parseComponentProps,
  _e as pickPath,
  N as projectForExport,
  j as provideAstraContext,
  w as registerWidget,
  ue as resolveHostComponent,
  ie as resolveUiTheme,
  I as revokeBlobUrls,
  L as safeMediaUrl,
  ne as saveUiTheme,
  z as scaleSelection,
  o as setAssetBaseUrl,
  K as sitePath,
  O as snapPosition,
  G as snapResize,
  Te as stripVueExt,
  le as templates,
  V as themeById,
  Y as themes,
  me as uiThemes,
  q as unregisterWidget,
  r as useAstraContext,
  ve as useDataRuntime,
  Z as useWorkbench,
  J as validateProject
};
