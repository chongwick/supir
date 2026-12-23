      parent = Class.new do
        def m
        end
      end

      child = Class.new(parent) do
        def m
          super()
        end
      end

      obj = child.new
      -> { obj.m { } }.should_not complain(verbose: true)
