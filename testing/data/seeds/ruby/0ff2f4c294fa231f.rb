    enum = [*1..1000, nil].each_entry
    assert_raise(ArgumentError) {enum.min(1001)}
    assert_raise(ArgumentError) {enum.max(1001)}
