      Class.new do
        define_method(:foo) do
          break 42
        end
      end.new.foo.should == 42
