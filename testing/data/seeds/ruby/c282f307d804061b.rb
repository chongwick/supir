    a = [0, 1, 2]
    assert_equal([2, 1, 0], a.rindex.to_a)
    assert_equal(1, a.rindex {|x| x == 1 })

    a = [0, 1]
    e = a.rindex
    assert_equal(1, e.next)
    a.clear
    assert_raise(StopIteration) { e.next }

    o = Object.new
    class << o; self; end.class_eval do
      define_method(:==) {|x| a.clear; false }
    end
    a = [nil, o]
    assert_equal(nil, a.rindex(0))

    a = Array.new(100, 0)
    o = Object.new
    o.define_singleton_method(:to_int) { a.pop(99); 0 }
    assert_equal(0, a.rindex(0, offset: o))
    a = Array.new(100, 0)
    o.define_singleton_method(:to_int) { a.pop(99); -1 }
    assert_equal(0, a.rindex(0, offset: o))
