      m = Module.new do
        def foo(a, b:, &block)
          [a, b, block.call]
        end
      end

      c = Class.new do
        include m

        def foo(a, b:, &block)
          eval "super"
        end
      end

      object = c.new
      object.foo(1, b: 2) { 3 }.should == [1, 2, 3]
