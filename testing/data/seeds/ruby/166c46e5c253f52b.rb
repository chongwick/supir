    assert_raise_with_message(NoMatchingPatternError, "0: 2 === 0 does not return true") do
      0 => 1 | 2
    end
