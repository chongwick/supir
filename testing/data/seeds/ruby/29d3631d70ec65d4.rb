    key = :"1 non symbol member"
    struct_class = Struct.new(key, keyword_init: true)
    t1 = struct_class.new(key => 1)
    t2 = struct_class.new(key => 2)
    t1.hash.should_not == t2.hash
