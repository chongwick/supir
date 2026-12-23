    assert_raise_with_message(NoMatchingPatternError, "[]: Hash === [] does not return true") do
      [] => Hash[]
    end

    assert_raise_with_message(NoMatchingPatternError, "0: 0 does not respond to #deconstruct") do
      0 => []
    end

    assert_raise_with_message(NoMatchingPatternError, "[0]: [0] length mismatch (given 1, expected 0)") do
      [0] => []
    end

    assert_raise_with_message(NoMatchingPatternError, "[]: [] length mismatch (given 0, expected 1+)") do
      [] => [_, *]
    end

    assert_raise_with_message(NoMatchingPatternError, "[0, 0]: 1 === 0 does not return true") do
      [0, 0] => [0, 1]
    end

    assert_raise_with_message(NoMatchingPatternError, "[0, 0]: 1 === 0 does not return true") do
      [0, 0] => [*, 0, 1]
    end
