    set = Set.new
    10_000.times do |i|
      set << i
    end
    set = set.dup

    10_000.times do |i|
      assert_include set, i
    end
