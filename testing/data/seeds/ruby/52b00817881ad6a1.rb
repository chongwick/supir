  Good = :ok

  def incoming_one
    second
  end

  def incoming_two
    second
  end

  def second
    ::Good
  end

  # Make `second` side exit on its first instruction
  trace = TracePoint.new(:line) { }
  trace.enable(target: method(:second))

  incoming_one
  # Recompile now that the constant cache is populated, so we get a fallthrough from `incoming_one` to `second`
  # (this is need to reproduce with --yjit-call-threshold=1)
  RubyVM::YJIT.code_gc if defined?(RubyVM::YJIT)
  incoming_one
  incoming_two

  # Trigger a constant cache miss in rb_vm_opt_getconstant_path (in `second`) next time it's called
  module InvalidateConstantCache
    Good = nil
  end

  incoming_one
