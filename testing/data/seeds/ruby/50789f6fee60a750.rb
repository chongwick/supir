      src = '_="foo-1"'; f = "test.rb"; n = 1
      opt = {frozen_string_literal: true, debug_frozen_string_literal: true}
      str = RubyVM::InstructionSequence.compile(src, f, f, n, **opt).eval
      assert_equal("foo-1", str)
      assert_predicate(str, :frozen?)
      assert_raise_with_message(FrozenError, /created at #{Regexp.quote(f)}:#{n}/) {
        str << "x"
      } unless ENV['RUBY_ISEQ_DUMP_DEBUG']
