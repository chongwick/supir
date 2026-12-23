    required_methods = [:block, :unblock, :kernel_sleep, :io_wait, :fiber_interrupt]
    scheduler = Object.new
    required_methods.each do |method|
      scheduler.define_singleton_method(method) {}
    end
    Fiber.set_scheduler(scheduler)
    Fiber.set_scheduler(nil)
    Fiber.scheduler.should == nil
