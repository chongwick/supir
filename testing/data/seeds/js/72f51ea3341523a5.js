assertTrue(/^[^]*$/v.test('asdf'));
assertTrue(/^[^]*$/v.test(''));
assertTrue(/^[^]*$/v.test('🤯'));
assertTrue(/^(([^]+?)*)$/v.test('asdf'));
assertTrue(/^(([^]+?)*)$/v.test(''));
assertTrue(/^(([^]+?)*)$/v.test('🤯'));
