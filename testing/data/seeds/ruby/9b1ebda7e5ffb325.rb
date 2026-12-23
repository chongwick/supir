    c = Class.new do
      protected
      attr :foo, true
    end

    -> { c.new.foo }.should.raise(NoMethodError)
    -> { c.new.foo=1 }.should.raise(NoMethodError)
