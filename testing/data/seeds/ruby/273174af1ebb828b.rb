  begin
    123.instance_eval %{
      Const = 1
    }
    "bad"
  rescue TypeError => e
    raise "bad" if defined?(Integer::Const)
    e.message
  end
