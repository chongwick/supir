    c = Class.new do
      protected
      attr :foo, :bar
    end

    -> { c.new.foo }.should.raise(NoMethodError)
    -> { c.new.bar }.should.raise(NoMethodError)
