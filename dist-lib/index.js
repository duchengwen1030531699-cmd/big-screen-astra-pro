import { K as r, C as o, A as i } from "./chunks/context-DoCWroS7.js";
import { D as E, a as f, b as h, c as U, d as u, e as T, f as y, g as S, h as x, i as C, j as P, k as _, l as b, m as v, n as D, o as R, p as W, q as k, r as B, s as F, t as H, u as N, v as j, w, x as I, y as L, z as M, B as z, E as K, F as O, G, H as V, I as Y, J as q, L as J } from "./chunks/context-DoCWroS7.js";
import { AstraPlayer as n } from "./player.js";
import { A as l } from "./chunks/editor-Hb-EoZrs.js";
import { _ as Q, u as Z } from "./chunks/editor-Hb-EoZrs.js";
import { D as ee, U as se, c as ae, i as te, l as re, m as oe, r as ie, s as ne, t as le, u as me } from "./chunks/ui-themes-IJz7m062.js";
import { i as de, a as ge, l as pe, m as Ae, n as Ee, p as fe, r as he, s as Ue } from "./chunks/component-loader-C-cNuCPO.js";
import { _ as Te, a as ye, f as Se, i as xe, n as Ce, p as Pe, u as _e } from "./chunks/ScreenPlayer-CaRWHXIJ.js";
function g(e = {}) {
  return {
    install(s) {
      const a = r(e);
      if (typeof e.assetBaseUrl == "string" && e.assetBaseUrl && o(e.assetBaseUrl), Array.isArray(e.widgets))
        for (const t of e.widgets)
          a.registry.registerWidget(t);
      s.provide(i, a), s.component("AstraPlayer", n), s.component("AstraWorkbench", l);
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
  Te as ScreenCanvas,
  ye as ScreenPlayer,
  se as UI_THEME_STORAGE_KEY,
  Q as Workbench,
  h as alignNodes,
  U as assetPath,
  u as backgroundStyles,
  T as borderStyles,
  y as bounds,
  S as catalog,
  x as chartTypes,
  g as createAstra,
  ae as createHistoryManager,
  C as createHttpStorageAdapter,
  P as createIndexedDbStorageAdapter,
  _ as createNode,
  b as createWidgetRegistry,
  v as defaultRegistry,
  D as distributeNodes,
  Se as fetchRows,
  R as fitScale,
  W as getAssetBaseUrl,
  k as getCatalog,
  B as getWidget,
  F as hasWidget,
  xe as interpolate,
  de as isRemoteEsmUrl,
  ge as isUnsafeComponentPath,
  te as isValidUiTheme,
  pe as listAvailableComponents,
  H as listCustomWidgets,
  re as loadSavedUiTheme,
  oe as makeProject,
  Ae as matchComponentEntry,
  N as migrateProject,
  Ee as normalizeComponentPath,
  Ce as normalizeRows,
  fe as parseComponentProps,
  Pe as pickPath,
  j as projectForExport,
  w as provideAstraContext,
  I as registerWidget,
  he as resolveHostComponent,
  ie as resolveUiTheme,
  L as revokeBlobUrls,
  M as safeMediaUrl,
  ne as saveUiTheme,
  z as scaleSelection,
  o as setAssetBaseUrl,
  K as sitePath,
  O as snapPosition,
  G as snapResize,
  Ue as stripVueExt,
  le as templates,
  V as themeById,
  Y as themes,
  me as uiThemes,
  q as unregisterWidget,
  r as useAstraContext,
  _e as useDataRuntime,
  Z as useWorkbench,
  J as validateProject
};
