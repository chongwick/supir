    states = []
    outer = Fiber.new do
      middle = Fiber.new do
        inner = Fiber.new do
          Fiber.new { states << :leaf_end }.transfer
          states << :inner_after_transfer
        end
        inner.resume
        states << :middle_after_resume
      end
      middle.transfer
      states << :outer_after_transfer
    end

    outer.resume
    # The leaf has no resumer, so control follows resumes down from the root Fiber and
    # stops at outer. inner, which transferred to the leaf, stays suspended.
    states.should == [:leaf_end, :outer_after_transfer]
