    assert_raise(TypeError) do
      RubyVM::InstructionSequence.compile_prism(Object.new)
    end
