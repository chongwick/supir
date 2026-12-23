  def m
    yield 1
  end

  m{|ib|
    m{|jb|
      i = 20
    }
  }
