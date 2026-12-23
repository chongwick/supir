    fiber1 = Fiber.new { true }
    fiber2 = Fiber.new { fiber1.transfer; Fiber.yield 10 ; Fiber.yield 20; raise }
    fiber2.resume.should == 10
    fiber2.resume.should == 20
