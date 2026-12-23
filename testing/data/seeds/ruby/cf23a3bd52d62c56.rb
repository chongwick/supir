    code = '[/(?<captured>#@)/ =~ "#@", defined?(captured)]'
    inst = RubyVM::InstructionSequence
    results = inst.methods(false).grep(/\Acompile_(?!file|option)\w+\z/).group_by do |compile|
      inst.__send__(compile, code).eval
    end
    assert_equal [[0, "local-variable"]], results.keys, results
