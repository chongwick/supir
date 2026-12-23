      inspected = Fiber.new {}.inspect
      inspected.should =~ /\A#<Fiber:0x\h+ .+ \(created\)>\z/
