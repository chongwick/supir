    root = Fiber.current
    fiber = Fiber.new do
      2.times do
        begin
          root.transfer
        rescue RuntimeError => e
          e.message.should == "msg"
        end
      end
      :done
    end
    fiber.transfer
    fiber.raise("msg").should == nil
    fiber.raise("msg").should == :done
    fiber.should_not.alive?
