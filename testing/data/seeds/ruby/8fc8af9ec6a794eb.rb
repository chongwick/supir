      key = Object.new
      def key.to_str; "Foo"; end
      Fiber.new { Fiber[key] = 42; Fiber["Foo"] }.resume.should == 42
