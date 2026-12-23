    enum1 = [1,2,3].select
    enum2 = enum1.each_with_index
    enum2.should.instance_of?(Enumerator)
    enum1.should_not == enum2
