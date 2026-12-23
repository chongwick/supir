      inspected = Thread.new { Fiber.current.inspect }.value
      inspected.should =~ /\A#<Fiber:0x\h+ .*\(resumed\)>\z/
