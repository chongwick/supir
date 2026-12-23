      klass = Class.new
      refinement = Module.new do
        refine klass do
          def foo; end
        end
      end

      result = nil
      Module.new do
        using refinement
        result = klass.instance_method(:foo).class
      end

      result.should == UnboundMethod
