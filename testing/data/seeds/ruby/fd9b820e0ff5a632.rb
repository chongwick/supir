    key = :"#{self.class.name}#.#{self.object_id}"
    Fiber.new { Fiber[key] = 42; Fiber[key] }.resume.should == 42
