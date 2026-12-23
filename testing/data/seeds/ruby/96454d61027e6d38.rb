      Class.new do
        define_method(:foo) do
          next 42
        end
      end.new.foo.should == 42
