begin
    was_disabled = GC.disable
    m = ObjectSpace::WeakMap.new
    Thread.new { m[Object.new] = Object.new }.join
    GC.start
    assert_equal(0, m.size, 'https://bugs.ruby-lang.org/issues/22251')
    assert_equal(0, m.keys.size)
    assert_equal(0, m.size)
  ensure
    GC.enable unless was_disabled
end
