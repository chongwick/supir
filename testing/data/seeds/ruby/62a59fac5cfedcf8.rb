    f = Fiber.new(storage: {life: 42}) { nil }
    -> {
      f.storage
    }.should.raise(ArgumentError, /Fiber storage can only be accessed from the Fiber it belongs to/)
