    c = Class.new do
      protected
      attr_reader :foo
    end

    -> { c.new.foo }.should.raise(NoMethodError)
