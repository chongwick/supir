    c = Class.new do
      attr_writer :foo
    end
    obj = c.new
    obj.freeze

    -> { obj.foo = 42 }.should.raise(FrozenError)
