  class TrueClass
    Const = 1
  end
  true.instance_eval %{
    Const
  }
