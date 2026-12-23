    assert_valid_syntax("proc do |&nil| end")
    assert_valid_syntax("proc do |a, &nil| end")
    assert_valid_syntax("proc do |*rest, &nil| end")
    assert_valid_syntax("proc do |*rest, p, &nil| end")
    assert_valid_syntax("proc do |a, *rest, &nil| end")
    assert_valid_syntax("proc do |a, *rest, p, &nil| end")
    assert_valid_syntax("proc do |a, k: nil, &nil| end")
    assert_valid_syntax("proc do |a, k: nil, **kw, &nil| end")
    assert_valid_syntax("proc do |a, *rest, k: nil, &nil| end")
    assert_valid_syntax("proc do |a, *rest, k: nil, **kw, &nil| end")
    assert_valid_syntax("proc do |a, *rest, p, k: nil, &nil| end")
    assert_valid_syntax("proc do |a, *rest, p, k: nil, **kw, &nil| end")

    pr = eval "proc {|&nil|}"
    assert_nil(pr.call)
    assert_raise_with_message(ArgumentError, /block accepted/) {pr.call {}}
    pr = eval "proc {|a, &nil| a}"
    assert_nil(pr.call)
    assert_equal(1, pr.call(1))
    assert_raise_with_message(ArgumentError, /block accepted/) {pr.call {}}
