      refinement = Module.new do
        refine Integer do
          def foo; "foo from refinement"; end
        end
      end

      result = nil

      Module.new do
        using refinement

        Class.new do
          result = 1.foo
        end
      end

      result.should == "foo from refinement"
