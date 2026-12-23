    q = SizedQueue.new(1)
    q << 1
    pusher = Fiber.schedule { q << 2 }

    Fiber.scheduler.events.last.should == { event: :block, fiber: pusher, args: [q, nil] }

    popper = Fiber.schedule { q.pop.should == 1 }
    Fiber.scheduler.events.last.should == { event: :unblock, fiber: popper, args: [q, pusher] }

    [popper, pusher].each { |f| f.resume while f.alive? }
    q.pop.should == 2
