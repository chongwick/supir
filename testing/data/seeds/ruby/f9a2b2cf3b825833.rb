      source = "# coding: binary\n" + ':"\xff#{""}\u30cd"'
      message = %r{string literal encodings differ \(ASCII-8BIT / UTF-8\)}
      assert_raise_with_message(SyntaxError, message) { RubyVM::InstructionSequence.compile_parsey(source) }
      assert_raise_with_message(SyntaxError, message) { RubyVM::InstructionSequence.compile_prism(source) }

      source = "# coding: binary\n" + ':"\xff#{; ""}\u30cd"'
      iseq = RubyVM::InstructionSequence.compile_prism(source)
      assert_raise(Encoding::CompatibilityError) { iseq.eval }
