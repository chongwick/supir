    obj = Object.new
    obj.send(:initialize_copy, obj).should.equal?(obj)
