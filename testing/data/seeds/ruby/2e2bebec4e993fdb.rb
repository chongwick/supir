    bug9934 = '[ruby-core:63114] [Bug #9934]'
    require "objspace"
    path = File.expand_path("/foo")
    slot_size = Integer(ObjectSpace.dump(path)[/"slot_size":(\d+)/, 1])
    assert_operator(ObjectSpace.memsize_of(path), :<=, path.bytesize + slot_size, bug9934)
    path = File.expand_path("/a"*25)
    slot_size = Integer(ObjectSpace.dump(path)[/"slot_size":(\d+)/, 1])
    assert_operator(ObjectSpace.memsize_of(path), :<=,
                    (path.bytesize + 1) * 2 + slot_size, bug9934)
