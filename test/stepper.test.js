// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkStepper } from '../src/js/composables/stepper.js';

describe('lkStepper', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs with simple steps (local content, no url) and destroys without error', () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const stepper = lkStepper(host, {
      steps: [
        { id: 'account', title: 'Account', content: 'Account step' },
        { id: 'plan', title: 'Plan', content: 'Plan step' },
        { id: 'confirm', title: 'Confirm', content: 'Confirm step' },
      ],
    });
    expect(stepper.steps.length).toBe(3);
    expect(stepper.current).toBe(0);
    expect(() => stepper.destroy()).not.toThrow();
  });

  it('next()/prev() move between steps and fire onChange', async () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const onChange = vi.fn();
    const stepper = lkStepper(host, {
      steps: [
        { id: 'account', title: 'Account', content: 'Account step' },
        { id: 'plan', title: 'Plan', content: 'Plan step' },
        { id: 'confirm', title: 'Confirm', content: 'Confirm step' },
      ],
      onChange,
    });

    const ok = await stepper.next();
    expect(ok).toBe(true);
    expect(stepper.current).toBe(1);
    expect(onChange).toHaveBeenCalledTimes(1);
    const [step, ctx] = onChange.mock.calls[0];
    expect(step.id).toBe('plan');
    expect(ctx.source).toBe('api');
    expect(ctx.prev.id).toBe('account');

    const back = await stepper.prev();
    expect(back).toBe(true);
    expect(stepper.current).toBe(0);
    expect(onChange).toHaveBeenCalledTimes(2);

    stepper.destroy();
  });

  it('complete() on the last step fires onComplete', async () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const onComplete = vi.fn();
    const stepper = lkStepper(host, {
      steps: [
        { id: 'a', title: 'A', content: 'A' },
        { id: 'b', title: 'B', content: 'B' },
      ],
      current: 1,
      onComplete,
    });

    const done = await stepper.complete();
    expect(done).toBe(true);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(stepper.isComplete).toBe(true);

    stepper.destroy();
  });
});
