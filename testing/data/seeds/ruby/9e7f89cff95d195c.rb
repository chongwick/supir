  def foo(s)
    s.m1 = 1
  end

  max_alloc_size, rbasic_size, rvalue_overhead = GC::INTERNAL_CONSTANTS.fetch_values(
        :RVARGC_MAX_ALLOCATE_SIZE,
        :RBASIC_SIZE,
        :RVALUE_OVERHEAD
      ) { skip(:ok) }
  max_embedded_members = (max_alloc_size - rbasic_size - rvalue_overhead) / 8
  S = Struct.new(*(1..(max_embedded_members + 1)).map { |i| :"m#{i}" })
  foo(S.new) # compile the inline store on a non-frozen receiver
  foo(S.new)
  frozen = S.new.freeze
  begin
    foo(frozen)
    :bad
  rescue FrozenError
    :ok
  end
