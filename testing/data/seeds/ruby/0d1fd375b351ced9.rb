    assert_raise_with_message(NoMatchingPatternError, "[0]: 1 === 0 does not return true") do
      case [0]
      in [1] => _
      end
    end
