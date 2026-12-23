    (class << Object.new; self; end).class_eval do
      def foo; end
      public(:foo).should.equal?(:foo)
      public([:foo, :foo]).should == [:foo, :foo]
      public(:foo, :foo).should == [:foo, :foo]
      public.should.equal?(nil)
    end
