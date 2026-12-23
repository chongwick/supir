    assert_equal([3, 3], [3].minmax)
    assert_equal([1, 3], [1, 2, 3, 1, 2].minmax)
    assert_equal([3, 1], [1, 2, 3, 1, 2].minmax {|a,b| b <=> a })
    cond = ->((a, ia), (b, ib)) { (b <=> a).nonzero? or ia <=> ib }
    assert_equal([[3, 2], [1, 3]], [1, 2, 3, 1, 2].each_with_index.minmax(&cond))
    ary = %w(albatross dog horse)
    assert_equal(["albatross", "horse"], ary.minmax)
    assert_equal(["dog", "albatross"], ary.minmax {|a,b| a.length <=> b.length })
    assert_equal([1, 3], [3,2,1].minmax)

    class << (obj = Object.new)
      def <=>(x) 1 <=> x end
      def coerce(x) [x, 1] end
    end
    ary = [obj, 1.0].minmax
    assert_same(obj, ary[0])
    assert_equal(obj, ary[1])
