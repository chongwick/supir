    embedded = +"alpha"
    packed = [embedded].pack("p")
    Ractor.make_shareable(packed)

    assert_predicate packed, :frozen?
    assert_predicate embedded, :frozen?
    assert_same embedded, packed.unpack1("p")
    if GC.respond_to?(:compact)
      GC.verify_compaction_references(expand_heap: true, toward: :empty)
      assert_same embedded, packed.unpack1("p")
    end
