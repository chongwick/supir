    c = Class.new
    name = "X\u{5b9a 6570}"
    c.const_set(name, 1)
    prev_line = __LINE__ - 1
    assert_warning(<<-WARNING) {c.const_set(name, 2)}
#{__FILE__}:#{__LINE__-1}: warning: already initialized constant #{c}::#{name}
#{__FILE__}:#{prev_line}: warning: previous definition of #{name} was here
WARNING
