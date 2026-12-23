    hash = eval("# frozen-string-literal: false\n""{foo: 'foo'}")
    assert_not_predicate(hash[:foo], :frozen?)
