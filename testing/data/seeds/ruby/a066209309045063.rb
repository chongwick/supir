    k, rest = (2**32 - 217).divmod(100_001)
    assert_raise_with_message(RegexpError, /too big compiled program/) do
      Regexp.new("(?:#{'.{100000,}' * k}.{#{rest - 1},})?")
    end
