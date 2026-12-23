    new_proc = Proc.new {}
    ({}.default_proc = new_proc).should.equal?(new_proc)
