    struct = Struct.new(:arg, keyword_init: 1)
    struct.keyword_init?.should == true

    struct = Struct.new(:arg, keyword_init: "")
    struct.keyword_init?.should == true

    struct = Struct.new(:arg, keyword_init: [])
    struct.keyword_init?.should == true

    struct = Struct.new(:arg, keyword_init: {})
    struct.keyword_init?.should == true
