  def compiled_method
    Fiber.yield
    42
  end

  # Compile the method
  10.times { compiled_method rescue nil }

  fiber = Fiber.new { compiled_method }
  fiber.resume # suspends inside compiled_method — it's now on the fiber's stack

  # Enable tracing while compiled_method is on the fiber's stack.
  # This triggers rb_yjit_tracing_invalidate_all with on-stack iseqs.
  TracePoint.new(:call) {}.enable

  # Resume the fiber — compiled_method's iseq must still be valid
  fiber.resume.to_s
