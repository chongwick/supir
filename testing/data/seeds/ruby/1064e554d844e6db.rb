      inner = nil

      outer = Fiber.new(blocking: false) do
        inner = Fiber.schedule { }
      end
      outer.resume

      inner.should.is_a?(Fiber)
