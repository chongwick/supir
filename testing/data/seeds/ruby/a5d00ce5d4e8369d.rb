    Module.new do
      refine String do
        -> {
          include Module.new
        }.should.raise(TypeError, "Refinement#include has been removed")
      end
    end
