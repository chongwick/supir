    assert_raise_with_message(NoMatchingPatternError, "0: guard clause does not return true") do
      case 0
      in _ if false
      end
    end

    assert_raise_with_message(NoMatchingPatternError, "0: guard clause does not return true") do
      case 0
      in _ unless true
      end
    end
