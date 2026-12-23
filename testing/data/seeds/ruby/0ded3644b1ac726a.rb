    class MyFiber < Fiber
    end
    fiber = MyFiber.new {}
    fiber.resume
    fiber.should.instance_of?(MyFiber)
