  catch(:foo){
    1.times{
      throw :foo, :ok
    }
  }
