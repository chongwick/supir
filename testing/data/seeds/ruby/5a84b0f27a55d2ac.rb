  mod = Module.new
  mod.instance_eval %{
    Const = 1
  }
  raise if defined?(Module::Const)
  mod.singleton_class.constants
