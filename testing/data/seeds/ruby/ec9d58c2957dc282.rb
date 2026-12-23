    ary = [*1..1000, nil]
    assert_raise(ArgumentError) {ary.sort}
    assert_raise(ArgumentError) {ary.sort {|a, b| a <=> b}}
    assert_raise(ArgumentError) {ary.dup.sort!}
