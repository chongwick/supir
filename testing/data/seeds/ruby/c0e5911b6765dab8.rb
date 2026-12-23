    a = Array.new(3, &:to_s)
    b = a.dup
    o = Object.new
    o.define_singleton_method(:eql?) do |_|
      a.clear
      b.clear
      true
    end
    a[1] = o
    assert_send([a, :eql?, b])

    a = [0, nil, nil]
    b = [0, 1, nil]
    o = Object.new
    o.define_singleton_method(:eql?) do |_|
      b.pop
      true
    end
    a[1] = o
    assert_not_send([a, :eql?, b])
