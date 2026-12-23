  CONSTANT = 1

  iseq = RubyVM::InstructionSequence.compile(<<~RUBY)
    CONSTANT
  RUBY

  iseq.eval
  iseq = nil

  GC.start
  CONSTANT = 2
