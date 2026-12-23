    enum = [*1..1000, nil].each_entry
    assert_raise(ArgumentError) {enum.min_by(1001) {|x| x}}
    assert_raise(ArgumentError) {enum.max_by(1001) {|x| x}}
