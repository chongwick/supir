    o = Object.new
    o.freeze
    -> { o.define_singleton_method(:foo) { 1 } }.should.raise(FrozenError)
