      %w[literal experimental_copy experimental_everything].each do |mode|
        source = "# shareable_constant_value: #{mode}\n" + <<~'RUBY'
          scope = Module.new
          value = 1
          scope::A = "v#{value}"
          scope::B = "v#{value}"
          scope
        RUBY
        scope = RubyVM::InstructionSequence.compile_prism(source).eval
        assert Ractor.shareable?(scope::A), mode
        assert_equal mode == "literal", scope::A.equal?(scope::B), mode
      end
