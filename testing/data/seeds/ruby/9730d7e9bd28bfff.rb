  CONSTANT = 1

  iseq = RubyVM::InstructionSequence.compile(<<~RUBY)
    CONSTANT
  RUBY

  iseq = nil

  GC.start
  CONSTANT = 2
