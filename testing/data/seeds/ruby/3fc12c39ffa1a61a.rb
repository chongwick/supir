    assert_raise_with_message(NoMatchingPatternError, "0: 1 === 0 does not return true") do
      0 => 1
    end
