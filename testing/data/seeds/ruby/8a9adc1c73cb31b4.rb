    obj = Object.new
    obj.send(:initialize_copy, obj).should.equal?(obj)

    obj = Object.new.freeze
    obj.send(:initialize_copy, obj).should.equal?(obj)

    1.send(:initialize_copy, 1).should.equal?(1)
