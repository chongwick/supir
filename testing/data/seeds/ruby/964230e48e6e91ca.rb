    string = "[ruby-core:82936] [Bug #13930]"
    assert_raise_with_message(RuntimeError, string) do
      lambda do
        next
      rescue
        assert(false)
      ensure
        raise string
      end.call
      assert(false)
    end

    assert_raise_with_message(RuntimeError, string) do
      flag = true
      while flag
        flag = false
        begin
          next
        rescue
          assert(false)
        ensure
          raise string
        end
      end
    end

    iseq = RubyVM::InstructionSequence.compile(<<-RUBY)
    begin
      while true
        break
      end
    rescue
    end
    RUBY

    assert_equal false, iseq.to_a[13].any?{|(e,_)| e == :throw}
