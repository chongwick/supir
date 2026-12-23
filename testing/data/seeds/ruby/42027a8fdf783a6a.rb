      inspected = Fiber.new { Fiber.current.inspect }.resume
      inspected.should =~ /\A#<Fiber:0x\h+ .+ \(resumed\)>\z/
