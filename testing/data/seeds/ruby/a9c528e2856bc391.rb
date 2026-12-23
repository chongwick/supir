    Module.new do
      def foo; end
      module_function(:foo).should.equal?(:foo)
      module_function(:foo, :foo).should == [:foo, :foo]
    end
