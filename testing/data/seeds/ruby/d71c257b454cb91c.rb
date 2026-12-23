    c = Class.new do
      protected
      attr_accessor :foo
    end

    -> { c.new.foo }.should.raise(NoMethodError)
    -> { c.new.foo=1 }.should.raise(NoMethodError)
