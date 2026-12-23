    max = 65535

    over_def = "def m(" + Array.new(max + 1) {|i| "k#{i}:" }.join(", ") + "); end"
    err = assert_raise(SyntaxError) { RubyVM::InstructionSequence.compile(over_def) }
    assert_match(/too many keyword parameters/, err.message)

    over_call = "m(" + Array.new(max + 1) {|i| "k#{i}: 0" }.join(", ") + ")"
    err = assert_raise(SyntaxError) { RubyVM::InstructionSequence.compile(over_call) }
    assert_match(/too many keyword arguments/, err.message)

    # The maximum itself is still accepted.
    ok_def = "def m(" + Array.new(max) {|i| "k#{i}:" }.join(", ") + "); end"
    assert_nothing_raised(SyntaxError) { RubyVM::InstructionSequence.compile(ok_def) }
