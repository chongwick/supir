    bug = '[ruby-core:82674] [Bug #13874]'
    s = "\xe5".b
    u = Encoding::UTF_8
    assert_equal("?", s.encode(u, u, invalid: :replace, replace: "?"),
                 "should replace invalid byte")
    assert_predicate(s, :valid_encoding?, "any char is valid in binary")
    assert_equal("?", s.encode(u, u, invalid: :replace, replace: "?"),
                 "#{bug} coderange should not have side effects")
