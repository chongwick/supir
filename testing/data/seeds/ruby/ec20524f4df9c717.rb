      Fiber.new { Fiber["key"] = 42; Fiber[:key] }.resume.should == 42
      Fiber.new { Fiber[:key] = 42; Fiber["key"] }.resume.should == 42
