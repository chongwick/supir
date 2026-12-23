    assert_raise_with_message(NoMatchingPatternError, "[]: Hash === [] does not return true") do
      [] => Hash[*, _, *]
    end

    assert_raise_with_message(NoMatchingPatternError, "0: 0 does not respond to #deconstruct") do
      0 => [*, _, *]
    end

    assert_raise_with_message(NoMatchingPatternError, "[]: [] length mismatch (given 0, expected 1+)") do
      [] => [*, _, *]
    end

    assert_raise_with_message(NoMatchingPatternError, "[0]: [0] does not match to find pattern") do
      [0] => [*, 1, *]
    end

    assert_raise_with_message(NoMatchingPatternError, "[0]: [0] does not match to find pattern") do
      [0] => [*, {a:}, *]
      raise a # suppress "unused variable: a" warning
    end
