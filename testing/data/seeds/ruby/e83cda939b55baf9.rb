    a = Array.new(3, &:to_s)
    b = a.dup
    extra = Array.new(100, &:to_s)
    o = Object.new
    o.define_singleton_method(:eql?) do |_|
      a.concat(extra)
      b.concat(extra)
      true
    end
    a[1] = o
    assert_send([a, :eql?, b])

    a = Array.new(3, &:to_s)
    b = a.dup
    o = Object.new
    o.define_singleton_method(:eql?) do |_|
      a.concat(extra)
      b.concat(extra.map(&:dup).tap { |e| e[-1] = :different })
      true
    end
    a[1] = o
    assert_not_send([a, :eql?, b])
