      src = '["foo"]'; f = "test.rb"; n = 1
      opt = {frozen_string_literal: true, debug_frozen_string_literal: true}
      ary = RubyVM::InstructionSequence.compile(src, f, f, n, **opt).eval
      assert_equal("foo", ary.first)
      assert_predicate(ary.first, :frozen?)
      assert_raise_with_message(FrozenError, /created at #{Regexp.quote(f)}:#{n}/) {
        ary.first << "x"
      } unless ENV['RUBY_ISEQ_DUMP_DEBUG']
