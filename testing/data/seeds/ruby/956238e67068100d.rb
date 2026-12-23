    disasm = RubyVM::InstructionSequence.disasm(Time.method(:at))
    assert_include disasm, "<builtin!time_s_at1/1>"
    assert_include disasm, "<builtin!time_s_at/4>"
