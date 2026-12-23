    int_refinement = nil
    str_refinement = nil
    m = Module.new {
      refine Integer do
        int_refinement = self
      end

      refine String do
        str_refinement = self
      end
    }
    assert_equal([int_refinement, str_refinement], m.refinements)
