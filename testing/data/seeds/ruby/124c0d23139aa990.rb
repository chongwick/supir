    Object.new.class.should.equal?(Object)

    1.class.should.equal?(Integer)
    3.14.class.should.equal?(Float)
    :hello.class.should.equal?(Symbol)
    "hello".class.should.equal?(String)
    [1, 2].class.should.equal?(Array)
    { 1 => 2 }.class.should.equal?(Hash)
