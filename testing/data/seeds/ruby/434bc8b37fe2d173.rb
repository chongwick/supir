      obj = 1 << 88
      ObjectSpace._id2ref(obj.object_id).should.equal?(obj)
