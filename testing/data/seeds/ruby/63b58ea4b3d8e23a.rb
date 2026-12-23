    o = Object.new
    def o.f
      a = 1
      f = Fiber.new { a = 2 }
      f.resume
      a
    end
    o.f.should == 2
