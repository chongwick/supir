    a = (1..100).to_a
    o = Object.new
    o.define_singleton_method(:hash) do
      a.clear
      0
    end
    a.unshift o
    assert_equal([o], Set.new.merge(a).to_a)
