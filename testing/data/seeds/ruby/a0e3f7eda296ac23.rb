    assert_equal(true, :hello.end_with?("llo"))
    assert_equal(false, :hello.end_with?("ll"))
    assert_equal(true, :hello.end_with?("el", "lo"))

    bug5536 = '[ruby-core:40623]'
    assert_raise(TypeError, bug5536) {:str.end_with? :not_convertible_to_string}
