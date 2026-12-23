  class C
    def inspect
      sleep 0.5
      'C!!'
    end
  end
  Thread.new{
    loop{
      p C.new
    }
  }
  sleep 0.1
