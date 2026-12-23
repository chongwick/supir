    f = Object.new
    f.instance_exec do
      def foo
        1
      end
    end
    f.foo.should == 1
    -> { Object.new.foo }.should.raise(NoMethodError)
