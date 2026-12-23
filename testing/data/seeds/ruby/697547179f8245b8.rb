      Class.new do
        result = []
        define_method(:foo) do
          if result.empty?
            result << :first
            redo
          else
            result << :second
            result
          end
        end
      end.new.foo.should == [:first, :second]
