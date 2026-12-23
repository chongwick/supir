      refinement_int = nil

      Module.new do
        refine Integer do
          refinement_int = self
        end
      end

      -> {
        refinement_int.refined_class
      }.should complain(/warning: Refinement#refined_class is deprecated and will be removed in Ruby 3.4; use Refinement#target instead/)
