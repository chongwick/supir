      inspected = Fiber.new { Fiber.current.inspect }.transfer
      inspected.should =~ /\A#<Fiber:0x\h+ .+ \(resumed\)>\z/
