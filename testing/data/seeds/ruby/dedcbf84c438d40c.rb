    [Proc.new {}, -> {}, proc {}].each { |p|
      p.to_proc.should.equal?(p)
    }
