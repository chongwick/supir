    q = Queue.new
    result = nil
    popper = Fiber.schedule { result = q.pop }

    Fiber.scheduler.events.last.should == { event: :block, fiber: popper, args: [q, nil] }
    q.num_waiting.should == 1

    pusher = Fiber.schedule { q << 42 }
    Fiber.scheduler.events.last.should == { event: :unblock, fiber: pusher, args: [q, popper] }

    [pusher, popper].each { |f| f.resume while f.alive? }
    result.should == 42
