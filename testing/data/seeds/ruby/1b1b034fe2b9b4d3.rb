    states = []
    target = Fiber.new do
      begin
        Fiber.yield
      rescue RuntimeError
        Fiber.new { states << :inner_end }.transfer
        states << :target_after_transfer
      end
    end

    target.resume
    target.raise "raised"
    states.should == [:inner_end, :target_after_transfer]
