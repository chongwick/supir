      refinery = Module.new do
        refine Array do
          def deconstruct
            [0]
          end
        end
      end

      result = nil
      Module.new do
        using refinery

        result =
          case []
          in [0]
            true
          end
      end

      result.should == true
