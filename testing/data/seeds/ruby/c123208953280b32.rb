    (class << Object.new; self; end).class_eval do
      def foo; end
      private(:foo).should.equal?(:foo)
      private([:foo, :foo]).should == [:foo, :foo]
      private(:foo, :foo).should == [:foo, :foo]
      private.should.equal?(nil)
    end
