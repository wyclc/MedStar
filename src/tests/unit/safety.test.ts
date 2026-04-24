import { describe, it, expect } from 'vitest';
import { matchAiSafetyRules } from '@/lib/safety';

describe('matchAiSafetyRules', () => {
  it('should return safety response for diagnosis keywords', () => {
    const result = matchAiSafetyRules('我的痘痘可以幫我診斷嗎？');
    expect(result).not.toBeNull();
    expect(result).toContain('超出我的回答範圍');
  });

  it('should return safety response for treatment guarantee', () => {
    const result = matchAiSafetyRules('打玻尿酸保證效果嗎？');
    expect(result).not.toBeNull();
  });

  it('should return safety response for best clinic recommendation', () => {
    const result = matchAiSafetyRules('推薦哪間診所最好？');
    expect(result).not.toBeNull();
  });

  it('should return null for safe questions', () => {
    const result = matchAiSafetyRules('玻尿酸和肉毒桿菌有什麼差別？');
    expect(result).toBeNull();
  });

  it('should return null for general care questions', () => {
    const result = matchAiSafetyRules('做完雷射要注意什麼？');
    expect(result).toBeNull();
  });
});
