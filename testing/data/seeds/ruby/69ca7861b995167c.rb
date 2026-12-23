    ary = (1..1_000).to_a
    obj = Object.new
    obj.define_singleton_method(:to_int) do
      ary.replace((1..50).to_a)
      10
    end
    gen = Object.new
    # 49 will be out-of-bounds when ary.replace is called
    def gen.rand(lim) = 49
    assert_raise(RangeError) {ary.sample(obj, random: gen)}

    ary = (1..100).to_a
    gen = Object.new
    def gen.rand(lim) = lim-1
    assert_equal((41..50).to_a.reverse, ary.sample(obj, random: gen))

    ary = (1..100).to_a
    gen = Object.new
    gen.define_singleton_method(:rand) do |lim|
      if (lim -= 1) <= 90
        ary.replace((1..50).to_a)
      end
      lim
    end
    assert_equal([], ary.sample(10, random: gen))
