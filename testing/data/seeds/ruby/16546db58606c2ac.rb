      -> do
        Fiber.current.raise(RuntimeError, "Expected error")
      end.should.raise(RuntimeError, "Expected error")
