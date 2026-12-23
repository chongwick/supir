    assert_warning("test:2: warning: key 1 is duplicated and overwritten on line 4\n") do
      RubyVM::InstructionSequence.compile_parsey(<<~RUBY, "test")
        {
          1 => :first,
          **1,
          1 => :last,
        }
      RUBY
    end
