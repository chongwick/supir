    omit "compaction is not supported on this platform" unless GC.respond_to?(:compact)

    first = +"alpha"
    trigger = Object.new
    trigger.define_singleton_method(:to_str) do
      GC.verify_compaction_references(expand_heap: true, toward: :empty)
      +"beta"
    end

    packed = [first, trigger].pack("pp")
    unpacked = packed.unpack("p*")
    assert_equal ["alpha", "beta"], unpacked
    assert_same first, unpacked[0]
