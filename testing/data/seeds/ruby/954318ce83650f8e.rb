      refinement = Module.new do
        refine String do
          def to_proc(*args)
            -> * { 'foo' }
          end
        end
      end

      result = nil
      Module.new do
        using refinement
        result = ["hola"].map(&"upcase")
      end

      result.should == ['foo']
