import { describe, expect, it } from 'vitest';
import { catalog, createNode } from '../src/workbench/catalog.js';
import { projectForExport, validateProject } from '../src/workbench/schema.js';
import { makeProject } from '../src/workbench/templates.js';

describe('SCADA 组态组件集成校验', () => {
  it('组件目录包含「组态」分类下的工业组态组件且默认属性完整', () => {
    const entry = catalog.find((c) => c.type === 'scada');
    expect(entry).toBeTruthy();
    expect(entry.category).toBe('组态');
    expect(entry.name).toBe('工业组态');

    const node = createNode('scada');
    expect(node.w).toBe(800);
    expect(node.h).toBe(480);
    expect(node.props.showTitle).toBe(false);
    expect(node.props.scadaProject).toBeNull();
    expect(node.props.scadaViewId).toBe('');
    expect(node.props.scadaInteractive).toBe(true);
    expect(node.props.scadaTransparentBg).toBe(true);
  });

  it('validateProject 应保留合法 scadaProject 并过滤异常结构', () => {
    const base = makeProject('blank');
    const validNode = createNode('scada');
    validNode.props.scadaViewId = 'v_main';
    validNode.props.scadaTransparentBg = false;
    validNode.props.scadaInteractive = false;
    validNode.props.scadaProject = {
      name: '泵站组态',
      hmi: {
        views: [
          {
            id: 'v_main',
            name: '主画面',
            type: 'svg',
            profile: { width: 800, height: 480, bkcolor: '#0b1929' },
            svgcontent: '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="480"></svg>',
          },
        ],
        layout: { start: 'v_main' },
      },
      dataSources: [],
    };

    const invalidNode = createNode('scada');
    invalidNode.props.scadaProject = /** @type {any} */ ({ bad: true });

    const validated = validateProject({ ...base, nodes: [validNode, invalidNode] });
    expect(validated.nodes[0].props.scadaProject?.name).toBe('泵站组态');
    expect(validated.nodes[0].props.scadaViewId).toBe('v_main');
    expect(validated.nodes[0].props.scadaTransparentBg).toBe(false);
    expect(validated.nodes[0].props.scadaInteractive).toBe(false);
    expect(validated.nodes[1].props.scadaProject).toBeNull();
  });

  it('projectForExport 应脱敏组态内 HTTP 数据源的敏感请求头', () => {
    const base = makeProject('blank');
    const node = createNode('scada');
    node.props.scadaProject = {
      name: '导出脱敏测试',
      hmi: { views: [] },
      dataSources: [
        {
          id: 'api_1',
          name: '泵站接口',
          kind: 'http',
          method: 'GET',
          url: 'https://api.example.com/pumps',
          headers: { Authorization: 'Bearer secret-token' },
        },
      ],
    };

    const exported = projectForExport({ ...base, nodes: [node] });
    expect(exported.nodes[0].props.scadaProject.dataSources[0].headers).toEqual({});
    expect(node.props.scadaProject.dataSources[0].headers).toEqual({
      Authorization: 'Bearer secret-token',
    });
  });
});
