    klass = Class.new do
      def foo
        42
      end
    end
    obj = klass.new
    obj.foo.should == 42
    -> {
      obj.singleton_method(:foo)
    }.should.raise(NameError) { |e|
      # a NameError and not a NoMethodError
      e.class.should == NameError
    }
