    refinement = nil
    as = nil
    Module.new do
      refine Array do
        refinement = self
        as = ancestors
      end
    end
    assert_equal([refinement], as, "[ruby-core:86949] [Bug #14744]")
