    obj = Object.new
    class << obj
      def foo; true; end
    end

    obj.foo.should == true

    class << obj
      private :foo
    end

    -> { obj.foo }.should.raise(NoMethodError)
