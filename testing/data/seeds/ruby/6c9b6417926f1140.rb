    iseq = RubyVM::InstructionSequence.compile("x = 1")
    assert_equal iseq.source_hash, iseq.to_a[4][:source_hash]
