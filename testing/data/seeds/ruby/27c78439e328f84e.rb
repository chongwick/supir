  catch(:foo){
    catch(:bar){
      throw :foo, :ok
    }
    :ng
  }
