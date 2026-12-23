    (class << Object.new; self; end).class_eval do
      def foo; end
      protected(:foo).should.equal?(:foo)
      protected([:foo, :foo]).should == [:foo, :foo]
      protected(:foo, :foo).should == [:foo, :foo]
      protected.should.equal?(nil)
    end
