    parent = Class.new do
      def m(*args, **kwargs)
        [args, kwargs]
      end
    end
    child = Class.new(parent) do
      def m(*args, **nil)
        super
      end
    end
    child.new.m(1, 2).should == [[1, 2], {}]
