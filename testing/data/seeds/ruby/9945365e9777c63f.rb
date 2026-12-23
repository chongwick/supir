    q = SizedQueue.new(1)
    q << 1
    error = nil
    pusher = Fiber.schedule do
      q << 2
    rescue ClosedQueueError => e
      error = e
    end

    closer = Fiber.schedule { q.close }
    [closer, pusher].each { |f| f.resume while f.alive? }
    error.should.is_a?(ClosedQueueError)
