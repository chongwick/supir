      klass = Class.new
      refinement = nil
      Module.new do
        refinement = refine(klass) do
          def refined_method; end
        end
      end

      klass.descendants.should_not.include?(refinement)
      refinement.descendants.should_not.include?(klass)
