    Module.new do
      refine String do
        -> {
          prepend Module.new
        }.should.raise(TypeError, "Refinement#prepend has been removed")
      end
    end
