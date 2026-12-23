    states = []
    fiber1 = Fiber.new { states << :fiber1 }
    fiber2 = Fiber.new { states << :fiber2_start; Fiber.yield fiber1.transfer; states << :fiber2_end}
    fiber2.resume.should == [:fiber2_start, :fiber1]
    -> { fiber2.transfer }.should.raise(FiberError)
