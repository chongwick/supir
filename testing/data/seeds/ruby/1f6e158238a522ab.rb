    o = Object.new
    o.freeze
    -> { o.remove_instance_variable(:@foo) }.should.raise(FrozenError)
    -> { o.remove_instance_variable(:foo) }.should.raise(NameError)
