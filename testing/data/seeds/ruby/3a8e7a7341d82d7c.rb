    c = Class.new do
      protected
      attr_writer :foo
    end

    -> { c.new.foo=1 }.should.raise(NoMethodError)
