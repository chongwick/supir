    klass = Class.new do
      attr_writer :foo
      def foo
        nil
      end
    end
    obj = klass.new

    -> {
      obj&.foo += 3
    }.should.raise(NoMethodError) { |e|
      e.name.should == :+
    }
