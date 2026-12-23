    %w[UTC Z -00:00].each do |name|
      zone = Object.new
      zone.define_singleton_method(:to_str) {name}
      assert_equal([0, 0, 0, 1, 1, 2000, 6, 1, false, "UTC"], Time.new(2000, 1, 1, 0, 0, 0, zone).to_a, name)
      assert_equal([0, 0, 0, 2, 1, 2000, 0, 2, false, "UTC"], Time.new(2000, 1, 1, 24, 0, 0, in: zone).to_a, name)
      assert_predicate(Time.new("2000-01-01 00:00:00", in: zone), :utc?, name)
      assert_equal(Time.utc(2000, 5, 2), Time.new(2000, 4, 31, 24, 0, 0, zone), name)
    end

    zone = Object.new
    def zone.to_str; "+24:00"; end
    assert_raise_with_message(ArgumentError, /utc_offset out of range/) {Time.new(2000, 1, 1, 0, 0, 0, zone)}
