      refinery = Module.new do
        refine Hash do
          def deconstruct_keys(_)
            {a: 0}
          end
        end
      end

      result = nil
      Module.new do
        using refinery

        result =
          case {}
          in a: 0
            true
          end
      end

      result.should == true
