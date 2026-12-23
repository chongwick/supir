    assert_raise_with_message(RegexpError, /invalid conditional pattern/) do
      Regexp.new("(x)|(?(1)x|x|)")
    end
    assert_raise_with_message(RegexpError, /invalid conditional pattern/) do
      Regexp.new("(?<b>x)(?<a>(?(<b>)x|x|))\\g<a>")
    end
