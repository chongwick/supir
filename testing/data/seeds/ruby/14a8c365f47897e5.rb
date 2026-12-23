    log = []
    splat = ->(tag) do
      Object.new.tap { |object| object.define_singleton_method(:to_hash) { log << tag; {tag => 1} } }
    end
    value = ->(tag) { log << tag; 1 }
    kw = ->(**k) { k }
    x, y, z = splat[:x], splat[:y], splat[:z]

    assert_equal({x: 1, y: 1}, {**x, **y})
    assert_equal([:x, :y], log.slice!(0..))

    assert_equal({x: 1, a: 1}, {**x, a: value[:v]})
    assert_equal([:x, :v], log.slice!(0..))

    assert_equal({x: 1, a: 1, y: 1, z: 1}, {**x, a: value[:v], **y, **z})
    assert_equal([:x, :v, :y, :z], log.slice!(0..))

    assert_equal({x: 1, y: 1}, kw.(**x, **y))
    assert_equal([:x, :y], log.slice!(0..))

    assert_equal({x: 1, a: 1}, kw.(**x, a: value[:v]))
    assert_equal([:x, :v], log.slice!(0..))
