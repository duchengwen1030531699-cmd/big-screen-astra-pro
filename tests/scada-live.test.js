import { expect, it } from 'vitest';
import { computed, reactive } from 'vue';
import { previewControls } from '../src/scada/library/live-preview.ts';

it('编辑画布响应首次推送和后续更新，保留零值、开关、告警与原配置', () => {
  const controls = {
    pump: {
      fixed: '9', sourceId: 's', field: 'devices[id=P01].rpm',
      powerSourceId: 's', powerField: 'running',
    },
  };
  const items = { pump: { property: { alarmSourceId: 's', alarmField: 'fault' } } };
  const payloads = reactive({});
  const live = computed(() => previewControls(controls, items, payloads).pump);
  expect(live.value.fixed).toBe('9');
  payloads.s = { devices: [{ id: 'P01', rpm: 0 }], running: false, fault: true };
  expect(live.value).toMatchObject({ fixed: 0, powerFixed: false, alarmFixed: true });
  payloads.s = { devices: [{ id: 'P01', rpm: 1450 }], running: true, fault: false };
  expect(live.value).toMatchObject({ fixed: 1450, powerFixed: true, alarmFixed: false });
  delete payloads.s;
  expect(live.value.fixed).toBe('9');
  expect(controls.pump).not.toHaveProperty('powerFixed');
});
