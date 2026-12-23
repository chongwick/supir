      Class.new do
        define_method(:foo) do
          return 42
        end
      end.new.foo.should == 42
