  def deep = 42
  def mid = deep
  def outer = mid

  # Compile all three methods with YJIT
  10.times { outer }

  # Enable tracing from within a call chain so that outer/mid/deep
  # are on the stack when rb_yjit_tracing_invalidate_all runs.
  # This triggers the on_stack_iseqs (delayed deallocation) path.
  def deep
    TracePoint.new(:line) {}.enable
    42
  end

  outer

  # After invalidation, verify YJIT can recompile and run correctly
  def deep = 42
  10.times { outer }
