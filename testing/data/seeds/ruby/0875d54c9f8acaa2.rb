    a = +"hello"
    def a.my_singleton_method; end
    a.class.should.equal?(String)
