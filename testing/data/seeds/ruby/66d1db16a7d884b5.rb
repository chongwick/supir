      parent = Class.new do
        def m(a)
        end
      end

      child = Class.new(parent) do
        def m(...)
          super(...)
        end
      end

      obj = child.new
      -> { obj.m(42) { } }.should_not complain(verbose: true)
