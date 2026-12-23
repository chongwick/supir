    omit "compaction is not supported on this platform" unless GC.respond_to?(:compact)

    embedded = +"alpha"
    reembeddable = String.new("bravo", capacity: 100)
    frozen = "charlie".freeze
    packed_p = [embedded, reembeddable, frozen].pack("p*")
    packed_P = [embedded].pack("P5")
    packed_dup = packed_p.dup

    GC.verify_compaction_references(expand_heap: true, toward: :empty)

    unpacked = packed_p.unpack("p*")
    assert_equal [embedded, reembeddable, frozen], unpacked
    assert_same embedded, unpacked[0]
    assert_same reembeddable, unpacked[1]
    assert_same frozen, unpacked[2]
    assert_equal [embedded, reembeddable, frozen], packed_dup.unpack("p*")
    assert_equal [embedded], packed_P.unpack("P5")
    assert_equal ["alp"], packed_P.unpack("P3")
