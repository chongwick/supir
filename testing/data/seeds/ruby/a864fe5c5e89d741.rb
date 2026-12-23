    assert_warning(/expected true or false as ignorecase/) do
      Regexp.new("foo", :i)
    end
