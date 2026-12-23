    ary = Array.new(1000) { |i| "s#{i}" }
    x = nil
    ary.sort! do |p, q|
      x ||= ary[0, 500]
      p <=> q
    end
    ary.clear
    assert_equal("s0", x[0])
