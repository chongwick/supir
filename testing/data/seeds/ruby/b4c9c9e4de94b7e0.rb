      code = "proc { <<END }\n hello\nEND"
      iseq = RubyVM::InstructionSequence.compile_prism(code)
      assert_operator iseq.to_a[4][:node_id], :>, -1
