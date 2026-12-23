      inspected = Fiber.new {}.tap(&:resume).inspect
      inspected.should =~ /\A#<Fiber:0x\h+ .+ \(terminated\)>\z/
