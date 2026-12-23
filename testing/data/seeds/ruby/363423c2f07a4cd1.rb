  begin
    class A
      12.instance_exec { @@a }
    end
  rescue NameError
    :ok
  end
