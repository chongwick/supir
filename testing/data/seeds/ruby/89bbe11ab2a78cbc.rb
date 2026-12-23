    ary = [*1..1000, nil]
    assert_raise(ArgumentError) {ary.each_entry.sort_by {|x| x}}
    assert_raise(ArgumentError) {ary.sort_by {|x| x}}
    assert_raise(ArgumentError) {ary.dup.sort_by! {|x| x}}
