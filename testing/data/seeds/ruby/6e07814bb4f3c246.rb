  Const = :top
  class C
    Const = :C
  end
  C.module_eval{
    Const
  }
