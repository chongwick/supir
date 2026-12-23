    assert_send [Regexp, :linear_time?, /a/]
    assert_send [Regexp, :linear_time?, 'a']
    assert_send [Regexp, :linear_time?, 'a', Regexp::IGNORECASE]
    assert_not_send [Regexp, :linear_time?, /(a)\1/]
    assert_not_send [Regexp, :linear_time?, "(a)\\1"]

    assert_not_send [Regexp, :linear_time?, /(?=(a))/]
    assert_not_send [Regexp, :linear_time?, /(?!(a))/]

    assert_send [Regexp, :linear_time?, /(?:b{0,0}?a){2,3}/]

    assert_send [Regexp, :linear_time?, /(a\1){0}/]

    assert_raise(TypeError) {Regexp.linear_time?(nil)}
    assert_raise(TypeError) {Regexp.linear_time?(Regexp.allocate)}
