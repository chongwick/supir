    code = <<~'RUBY'
      outer = nil
      m = Module.new
      outer::M = m
    RUBY
    iseq = RubyVM::InstructionSequence.compile(code)
    insn = iseq.disasm
    assert_no_match(/ getlocal\s/, insn, '[Bug #22377]') # unoptimized getlocal
