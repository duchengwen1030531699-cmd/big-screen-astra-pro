import { describe, it, expect, vi } from 'vitest';
import { defineComponent, h } from 'vue';
import {
  normalizeComponentPath,
  extractComponentMeta,
  listAvailableComponents,
  loadAvailableComponents,
  matchComponentEntry,
  resolveHostComponent,
  parseComponentProps,
  isRemoteEsmUrl,
  isUnsafeComponentPath,
} from '../src/workbench/component-loader.js';
import { createNode } from '../src/workbench/catalog.js';
import { makeProject } from '../src/workbench/templates.js';
import { validateProject } from '../src/workbench/schema.js';
import { createAstra, ASTRA_CONTEXT_KEY } from '../src/sdk/index.js';

describe('M4 代码组件外部项目组件按路径导入能力', () => {
  const SalesCard = defineComponent({ name: 'SalesCard', render: () => h('div', 'Sales') });
  const EnergyCard = defineComponent({ name: 'EnergyCard', render: () => h('div', 'Energy') });
  const DupLeft = defineComponent({ name: 'DupLeft', render: () => h('div', 'L') });
  const DupRight = defineComponent({ name: 'DupRight', render: () => h('div', 'R') });

  const componentsMap = {
    '/src/components/screen/SalesCard.vue': () => Promise.resolve({ default: SalesCard }),
    '@/components/widgets/EnergyCard.vue': EnergyCard,
    '/src/components/a/DetailPanel.vue': () => Promise.resolve({ default: DupLeft }),
    '/src/components/b/DetailPanel.vue': () => Promise.resolve({ default: DupRight }),
  };

  it('normalizeComponentPath 与安全拦截能正确归一化写法并拒绝穿越与非法协议', () => {
    expect(normalizeComponentPath('@/components/screen/SalesCard.vue')).toBe(
      'components/screen/SalesCard.vue'
    );
    expect(normalizeComponentPath('/src/components/screen/SalesCard.vue')).toBe(
      'components/screen/SalesCard.vue'
    );
    expect(normalizeComponentPath('./src\\components\\screen\\SalesCard.vue')).toBe(
      'components/screen/SalesCard.vue'
    );

    expect(isUnsafeComponentPath('../secret.js')).toBe(true);
    expect(isUnsafeComponentPath('javascript:alert(1)')).toBe(true);
    expect(normalizeComponentPath('../../evil.vue')).toBe('');

    expect(isRemoteEsmUrl('https://cdn.example.com/widgets/card.mjs?v=1')).toBe(true);
    expect(isRemoteEsmUrl('/widgets/card.js')).toBe(true);
    expect(isRemoteEsmUrl('https://cdn.example.com/Card.vue')).toBe(false);
  });

  it('listAvailableComponents 与 loadAvailableComponents 能提取自定义名称、区分同名组件并安全跳过报错项', async () => {
    const NamedCardA = defineComponent({ name: '销售总览卡片', render: () => h('div') });
    const NamedCardB = defineComponent({
      name: 'EnergyComp',
      title: '能耗监测面板',
      render: () => h('div'),
    });
    const DupA = defineComponent({ name: '详情弹窗', render: () => h('div') });
    const DupB = defineComponent({ name: '详情弹窗', render: () => h('div') });

    const richMap = {
      '/src/components/screen/Sales.vue': () => Promise.resolve({ default: NamedCardA }),
      '/src/components/screen/Energy.vue': () =>
        Promise.resolve({ default: NamedCardB, astraMeta: { title: '能耗实时监控' } }),
      '/src/components/screen/Desc.vue': {
        name: '描述符组件名称',
        component: () => Promise.resolve({ default: SalesCard }),
      },
      '/src/components/a/Detail.vue': DupA,
      '/src/components/b/Detail.vue': DupB,
      '/src/components/screen/Broken.vue': () => Promise.reject(new Error('load failed')),
    };

    // 同步调用：已同步对象与描述符立即显示名称，未缓存懒加载工厂显示归一化路径
    const syncList = listAvailableComponents(richMap);
    expect(syncList.find((x) => x.path === '/src/components/screen/Desc.vue')?.label).toBe(
      '描述符组件名称'
    );
    expect(syncList.find((x) => x.path === '/src/components/screen/Sales.vue')?.label).toBe(
      'components/screen/Sales.vue'
    );
    // 同名组件自动附带路径区分
    expect(syncList.find((x) => x.path === '/src/components/a/Detail.vue')?.label).toBe(
      '详情弹窗 (components/a/Detail.vue)'
    );

    // 异步加载后：读取 defineOptions name / astraMeta title，并写入缓存供同步调用复用
    const asyncList = await loadAvailableComponents(richMap);
    expect(asyncList.find((x) => x.path === '/src/components/screen/Sales.vue')?.label).toBe(
      '销售总览卡片'
    );
    expect(asyncList.find((x) => x.path === '/src/components/screen/Energy.vue')?.label).toBe(
      '能耗实时监控'
    );
    expect(asyncList.find((x) => x.path === '/src/components/screen/Broken.vue')?.label).toBe(
      'Broken'
    );

    // 缓存生效后，再次同步调用也能直接拿到中文名称
    const cachedSyncList = listAvailableComponents(richMap);
    expect(cachedSyncList.find((x) => x.path === '/src/components/screen/Sales.vue')?.label).toBe(
      '销售总览卡片'
    );

    // 描述对象同样可以被 resolveHostComponent 正确加载渲染
    const loadedDesc = await resolveHostComponent('/src/components/screen/Desc.vue', {
      components: richMap,
    });
    expect(loadedDesc.ok).toBe(true);
    expect(loadedDesc.component).toBe(SalesCard);

    // extractComponentMeta 优先级校验
    expect(
      extractComponentMeta({ default: NamedCardB }, '/src/components/screen/Energy.vue').name
    ).toBe('能耗监测面板');
  });

  it('resolveHostComponent 支持精确路径、@/与src/互转、无扩展名、尾部唯一匹配与歧义报错', async () => {
    // 1. exact / @ alias
    const r1 = await resolveHostComponent('@/components/screen/SalesCard.vue', {
      components: componentsMap,
    });
    expect(r1.ok).toBe(true);
    expect(r1.component).toBe(SalesCard);
    expect(r1.source).toBe('registry');

    // 2. 无扩展名匹配（同步组件）
    const r2 = await resolveHostComponent('components/widgets/EnergyCard', {
      components: componentsMap,
    });
    expect(r2.ok).toBe(true);
    expect(r2.component).toBe(EnergyCard);

    // 3. 短文件名唯一匹配
    const r3 = await resolveHostComponent('SalesCard', { components: componentsMap });
    expect(r3.ok).toBe(true);
    expect(r3.component).toBe(SalesCard);

    // 4. 重名组件冲突时应给出明确提示
    const r4 = await resolveHostComponent('DetailPanel.vue', { components: componentsMap });
    expect(r4.ok).toBe(false);
    expect(r4.error).toMatch(/多个同名组件/);

    // 5. 指定更完整子路径时可消除歧义
    const r5 = await resolveHostComponent('b/DetailPanel', { components: componentsMap });
    expect(r5.ok).toBe(true);
    expect(r5.component).toBe(DupRight);
  });

  it('resolveHostComponent 优先使用自定义 resolveComponent 解析器并在未注入时给出引导', async () => {
    const CustomComp = defineComponent({ name: 'CustomComp', render: () => h('span') });
    const resolver = vi.fn(async (p) => (p === 'custom://alarm' ? { default: CustomComp } : null));

    const okRes = await resolveHostComponent('custom://alarm', {
      components: componentsMap,
      resolveComponent: resolver,
    });
    expect(resolver).toHaveBeenCalledWith('custom://alarm');
    expect(okRes.ok).toBe(true);
    expect(okRes.source).toBe('resolver');
    expect(okRes.component).toBe(CustomComp);

    const noRegistryRes = await resolveHostComponent('@/components/Foo.vue', {});
    expect(noRegistryRes.ok).toBe(false);
    expect(noRegistryRes.error).toMatch(/import\.meta\.glob/);

    expect(matchComponentEntry('', componentsMap)).toBeNull();
  });

  it('parseComponentProps 正确校验 JSON 对象并拦截数组与语法错误', () => {
    expect(parseComponentProps('')).toEqual({ ok: true, value: {}, error: '' });
    expect(parseComponentProps('{"title":"营收概览","limit":5}')).toEqual({
      ok: true,
      value: { title: '营收概览', limit: 5 },
      error: '',
    });

    const arrRes = parseComponentProps('[1, 2, 3]');
    expect(arrRes.ok).toBe(false);
    expect(arrRes.error).toMatch(/JSON 对象/);

    const badRes = parseComponentProps('{bad json');
    expect(badRes.ok).toBe(false);
    expect(badRes.error).toMatch(/JSON 格式错误/);
  });

  it('validateProject 保留 custom 节点导入路径与参数，并兼容历史在线代码工作区工程', () => {
    const project = makeProject('blank');

    // 新方式：导入项目组件
    const hostNode = createNode('custom');
    hostNode.props.componentPath = '@/components/screen/SalesCard.vue';
    hostNode.props.componentProps = '{"title":"销售中心"}';

    // 历史方式：仅有 codeWorkspace.files 的旧工程
    const legacyCodeNode = createNode('custom');
    delete legacyCodeNode.props.componentMode;
    legacyCodeNode.props.componentPath = '';
    legacyCodeNode.props.codeWorkspace = {
      version: 1,
      entry: 'main.js',
      files: [{ path: 'main.js', content: 'export function mount(){}' }],
      activeFiles: [{ path: 'main.js', content: 'export function mount(){}' }],
      mode: 'replace',
      parameters: {},
      enabled: true,
      checkpoints: [],
    };

    project.nodes.push(hostNode, legacyCodeNode);
    const validated = validateProject(JSON.parse(JSON.stringify(project)));

    const savedHost = validated.nodes.find((n) => n.id === hostNode.id);
    expect(savedHost.props.componentMode).toBe('component');
    expect(savedHost.props.componentPath).toBe('@/components/screen/SalesCard.vue');
    expect(savedHost.props.componentProps).toBe('{"title":"销售中心"}');

    const savedLegacy = validated.nodes.find((n) => n.id === legacyCodeNode.id);
    expect(savedLegacy.props.componentMode).toBe('code');
  });

  it('createAstra 能注入 components 与 resolveComponent 至全局上下文', () => {
    const resolver = vi.fn();
    const mockApp = {
      provide: vi.fn(),
      component: vi.fn(),
    };

    createAstra({
      components: componentsMap,
      resolveComponent: resolver,
    }).install(/** @type {any} */ (mockApp));

    expect(mockApp.provide).toHaveBeenCalledWith(
      ASTRA_CONTEXT_KEY,
      expect.objectContaining({
        components: componentsMap,
        resolveComponent: resolver,
      })
    );
  });
});
