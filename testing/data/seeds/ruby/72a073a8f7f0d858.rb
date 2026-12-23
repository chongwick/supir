    a = Module.new do
      extend self
    end
    b = Module.new do
      def foo; :foo; end
    end

    a.include b
    a.foo.should == :foo
