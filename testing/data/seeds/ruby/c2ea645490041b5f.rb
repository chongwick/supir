    list = eval("# frozen-string-literal: true\n""['foo', 'bar']")
    assert_equal 2, list.length
    list.each { |str| assert_predicate str, :frozen? }
