      a = "hello".freeze
      a.send(:initialize).should.equal?(a)
