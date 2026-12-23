    refinements = Module.new {
      refine Integer do
      end

      refine String do
      end
    }.refinements
    assert_equal(Integer, refinements[0].target)
    assert_equal(String, refinements[1].target)
