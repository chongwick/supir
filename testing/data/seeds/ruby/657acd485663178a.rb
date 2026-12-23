      refinement_int = nil

      Module.new do
        refine Integer do
          refinement_int = self
        end
      end

      refinement_int.should_not.respond_to?(:refined_class)
