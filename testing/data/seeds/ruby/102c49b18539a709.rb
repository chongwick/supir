      inspected = Fiber.new { Fiber.yield }.tap(&:resume).inspect
      inspected.should =~ /\A#<Fiber:0x\h+ .+ \(suspended\)>\z/
