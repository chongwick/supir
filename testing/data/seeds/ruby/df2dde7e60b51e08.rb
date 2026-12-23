    states = []
    outer = nil

    outer = Fiber.new do
      Fiber.new do
        outer.kill
        states << :inner_resumed
      end.transfer
      states << :outer_resumed
    end

    outer.resume
    # Killing outer transfers into it to unwind, and the inner fiber is left
    # suspended, so neither fiber runs again.
    states.should == []
    outer.alive?.should == false
