      obj = "str"
      ObjectSpace._id2ref(obj.object_id).should.equal?(obj)
