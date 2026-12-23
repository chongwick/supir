    tm_class = nil
    zone = Object.new
    zone.define_singleton_method(:local_to_utc) {|t| tm_class = t.class; t}
    zone.define_singleton_method(:utc_to_local) {|t| t}
    Time.new(2000, 1, 1, 0, 0, 0, zone)
    assert_not_nil(tm_class)
    tm = tm_class.new(2000, 1, 1, 12)
    assert_predicate(tm, :utc?)
    assert_equal(0, tm.utc_offset)
    assert_equal("2000-01-01 12:00:00 UTC", tm.inspect)
